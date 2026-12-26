import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  actions?: ReactNode;
  children: ReactNode;
}

export default function Modal({ open, onClose, title, description, actions, children }: Props) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content className="modal-panel fixed inset-x-0 bottom-0 z-50 mx-auto flex h-[94dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-white/15 bg-surface shadow-2xl sm:bottom-auto sm:top-[4dvh] sm:h-[92dvh] sm:w-[calc(100%-3rem)] sm:rounded-3xl">
          <header className="flex items-center justify-between gap-3 border-b px-5 py-3 sm:px-8">
            <div className="min-w-0">
              <Dialog.Title className="truncate text-base font-medium">{title}</Dialog.Title>
              <Dialog.Description className="truncate text-sm text-muted">{description}</Dialog.Description>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {actions}
              <Dialog.Close className="icon-btn" aria-label="Close">
                <X size={18} aria-hidden />
              </Dialog.Close>
            </div>
          </header>
          <div className="flex-1 overflow-y-auto overscroll-contain" tabIndex={0} role="region" aria-label={title}>
            {children}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
