import { Download, ExternalLink } from 'lucide-react';
import Modal from '@/components/shared/Modal';
import { profile } from '@/data/profile';
import { useOverlay } from '@/hooks/useOverlay';

export default function ResumeViewer() {
  const { resumeOpen, close } = useOverlay();
  return (
    <Modal
      open={resumeOpen}
      onClose={close}
      title="Resume"
      description={`${profile.name}, ${profile.resumePages.length} pages`}
      actions={
        <>
          <a href={profile.resumePdf} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Open PDF in a new tab">
            <ExternalLink size={17} aria-hidden />
          </a>
          <a href={profile.resumePdf} download={profile.resumeFileName} className="btn-primary px-4 text-sm">
            <Download size={16} aria-hidden /> Download
          </a>
        </>
      }
    >
      <div className="space-y-5 bg-black/25 p-3 sm:p-8">
        {profile.resumePages.map((src, i) => (
          <img
            key={src}
            src={src}
            width={1400}
            height={1977}
            alt={`Resume page ${i + 1}. The same information appears on this site and as selectable text in the PDF.`}
            className="h-auto w-full rounded-lg bg-white"
          />
        ))}
      </div>
    </Modal>
  );
}
