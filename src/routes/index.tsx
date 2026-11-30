import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, ChevronRight, Crown, Heart, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import photo from "@/assets/creator-profile.png.asset.json";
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
  const [previewOpen, setPreviewOpen] = useState(false);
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
      <header className="page-topline"><a href="/" aria-label={`${creator.name} home`} className="wordmark">{creator.name.charAt(0).toLowerCase()}<span>.</span></a><span className="topline-note">OFF THE FEED. JUST FOR YOU.</span><span className="age-label">18+</span></header>
      <main className="creator-main">
        <section className="profile-section" aria-labelledby="creator-name">
          <div className="profile-photo-wrap"><img src={photo.url} alt={`${creator.name} at the beach`} className="profile-photo" fetchPriority="high" /><span className="profile-heart"><Heart size={15} fill="currentColor" /></span></div>
          <div className="availability"><span /> A LITTLE CLOSER, A LITTLE MORE ME</div>
          <h1 id="creator-name">{creator.name}<span className="verified" aria-label="Verified"><Check size={13} strokeWidth={3} /></span></h1>
          <p className="handle">{creator.handle}</p>
          <p className="tagline">You’ve seen the feed.<br />Now meet the side I keep just for you <span>♡</span></p>
          <div className="personal-note"><Heart size={12} /><span>Your new favorite little secret.</span></div>
        </section>
        <section className="links-section" aria-label="Explore my content">
          <div className="link-eyebrow"><span><span className="status-dot" /> THE GOOD STUFF</span><span>NEW MOMENTS, DAILY</span></div>
          <Button variant="creator" onClick={openContent} disabled={waiting}><span className="primary-symbol"><LockKeyhole size={19} /></span><span>my 🫢 content</span><ArrowUpRight size={21} /></Button>
          <p className="button-whisper">A little less innocent. A little more exclusive.</p>
          <div className="secondary-links">
            <Button variant="creatorLink" onClick={() => setPreviewOpen(true)}><span className="link-icon"><Heart size={19} /></span><span className="link-text">Free Preview<span>A little taste of what’s inside</span></span><span className="small-tag">TAKE A PEEK</span><ChevronRight size={17} /></Button>
            <Button variant="creatorLink" onClick={openContent} disabled={waiting}><span className="link-icon"><Crown size={20} /></span><span className="link-text">VIP Access<span>For the ones who want a little more</span></span><ChevronRight size={17} /></Button>
            <Button variant="creatorLink" onClick={openContent} disabled={waiting}><span className="link-icon"><Sparkles size={20} /></span><span className="link-text">Exclusive Drops<span>Little surprises. Only here.</span></span><span className="drop-dot" /><ChevronRight size={17} /></Button>
          </div>
        </section>
        <section className="preview-section" aria-labelledby="preview-heading">
          <div className="preview-heading"><h2 id="preview-heading">Some things stay off the feed.</h2><ArrowDown size={14} /></div>
          <div className="preview-grid">{["Behind the scenes", "Just for you", "After hours"].map((label, index) => <Button variant="preview" key={label} onClick={openContent} disabled={waiting} aria-label={`Unlock ${label}`}><img src={photo.url} alt="" className={`preview-image preview-image-${index}`} loading="lazy" /><span className="tile-shade" /><span className="tile-lock"><LockKeyhole size={16} /></span><span className="tile-label">{label}</span></Button>)}</div>
          <p className="preview-note"><LockKeyhole size={11} /> A peek is nice. Being inside is better.</p>
        </section>
        <footer className="creator-footer"><div className="footer-rule"><Heart size={13} /></div><p>Made for your eyes only.</p><div><span><ShieldCheck size={12} /> 18+ only</span><span className="footer-dot">·</span><span>Keep it our little secret</span></div><span className="copyright">© {new Date().getFullYear()} {creator.name}</span></footer>
      </main>
      <Dialog open={gateOpen} onOpenChange={setGateOpen}><DialogContent className="age-dialog"><div className="modal-icon"><LockKeyhole size={25} /></div><span className="modal-eyebrow">A LITTLE CHECK BEFORE WE GET CLOSER</span><DialogTitle className="modal-title">18+ Only</DialogTitle><DialogDescription className="modal-description">This content is intended for adults only. By continuing, you confirm you are 18 years or older.</DialogDescription><Button variant="creator" onClick={continueToContent}>I’m 18+ — Continue<ArrowUpRight size={19} /></Button>{linkPending && <p className="pending-note" role="status">My private page is getting ready. Check back soon ♡</p>}<Button variant="ghost" onClick={() => setGateOpen(false)}>Go Back</Button><p className="modal-trust"><ShieldCheck size={12} /> Your choice is remembered for 7 days.</p></DialogContent></Dialog>
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}><DialogContent className="free-preview-dialog"><DialogTitle>A little glimpse of {creator.name}</DialogTitle><DialogDescription>Sun on my skin. Not a care in the world.</DialogDescription><img className="free-preview-photo" src={photo.url} alt={`${creator.name} enjoying a sunny day at the beach`} /><Button variant="creator" onClick={() => { setPreviewOpen(false); openContent(); }}>See a little more<ArrowUpRight size={19} /></Button></DialogContent></Dialog>
    </div>
  );
}
