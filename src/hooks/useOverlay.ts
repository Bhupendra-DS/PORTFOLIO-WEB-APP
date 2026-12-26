import { useCallback } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

/**
 * Case studies and the resume viewer live in the query string (?project=…, ?view=resume),
 * so they can be shared as links and closed with the browser's back button.
 */
export function useOverlay() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const go = useCallback(
    (search: string) => {
      // Drop a leftover #section, otherwise going back would scroll to it instead of the reader's place.
      if (window.location.hash) {
        window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
      }
      navigate({ search }, { state: { inApp: true }, replace: location.search !== '' });
    },
    [navigate, location.search],
  );

  const close = useCallback(() => {
    if ((location.state as { inApp?: boolean } | null)?.inApp) navigate(-1);
    else navigate({ search: '' }, { replace: true });
  }, [navigate, location.state]);

  return {
    project: params.get('project'),
    resumeOpen: params.get('view') === 'resume',
    openProject: (slug: string) => go(`?project=${slug}`),
    openResume: () => go('?view=resume'),
    close,
  };
}
