import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, LockKeyhole, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import photo from "@/assets/creator-profile.png.asset.json";
import ctaPhoto from "@/assets/creator-cta.png.asset.json";
import { AGE_CONFIRMATION_DURATION, AGE_CONFIRMATION_KEY, AGE_MODAL_DELAY, creator, hasAgeConfirmation } from "@/lib/creator-config";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: `${creator.name} | A little closer` },
    { name: "description", content: `Get a little closer to ${creator.name}. Private moments, exclusive drops, and a peek beyond the feed. Adults only.` },
    { property: "og:title", content: `${creator.name} | A little closer` },
    { property: "og:description", content: "Off the feed. Just for you. Discover private moments and exclusive content. 18+ only." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const [gateOpen, setGateOpen] = useState(false);
  const [linkPending, setLinkPending] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function openContent() {
    let confirmed = false;
    try { confirmed = hasAgeConfirmation(localStorage.getItem(AGE_CONFIRMATION_KEY), Date.now()); } catch { /* Confirmation still works with storage disabled. */ }
    if (confirmed && creator.contentUrl) { window.location.assign(creator.contentUrl); return; }
    setWaiting(true);
    setLinkPending(false);
    timer.current = setTimeout(() => { setGateOpen(true); setWaiting(false); }, AGE_MODAL_DELAY);
  }

  function continueToContent() {
    if (!creator.contentUrl) { setLinkPending(true); return; }
    try { localStorage.setItem(AGE_CONFIRMATION_KEY, String(Date.now() + AGE_CONFIRMATION_DURATION)); } catch { /* Don't block navigation if storage is unavailable. */ }
    window.location.assign(creator.contentUrl);
  }

  return (
    <div className="creator-page">
      <main className="creator-main">
        <section className="profile-section" aria-labelledby="creator-name">
          <img src={photo.url} alt={`${creator.name} at the beach`} className="profile-photo" fetchPriority="high" />
          <div className="profile-shade" />
          <div className="profile-identity"><h1 id="creator-name">{creator.name}</h1><p className="handle">{creator.handle}</p></div>
        </section>
        <section className="links-section" aria-label="Explore my content">
          <p className="tagline">See all of my other content 🤍</p>
          <Button variant="creatorPhoto" onClick={openContent} disabled={waiting} aria-label="See more of me"><img src={ctaPhoto.url} alt="" className="cta-photo" /><span className="cta-shade" /><span className="cta-avatar"><img src={photo.url} alt="" /></span><span className="cta-caption">See more of me <ArrowUpRight size={22} /></span></Button>
        </section>
        <footer className="creator-footer"><ShieldCheck size={12} /><span>18+ only</span></footer>
      </main>
      <Dialog open={gateOpen} onOpenChange={setGateOpen}><DialogContent className="age-dialog"><div className="modal-icon"><LockKeyhole size={25} /></div><span className="modal-eyebrow">A LITTLE CHECK BEFORE WE GET CLOSER</span><DialogTitle className="modal-title">18+ Only</DialogTitle><DialogDescription className="modal-description">This content is intended for adults only. By continuing, you confirm you are 18 years or older.</DialogDescription><Button variant="creator" onClick={continueToContent}>I’m 18+ — Continue<ArrowUpRight size={19} /></Button>{linkPending && <p className="pending-note" role="status">My private page is getting ready. Check back soon ♡</p>}<Button variant="ghost" onClick={() => setGateOpen(false)}>Go Back</Button><p className="modal-trust"><ShieldCheck size={12} /> Your choice is remembered for 7 days.</p></DialogContent></Dialog>
    </div>
  );
}
