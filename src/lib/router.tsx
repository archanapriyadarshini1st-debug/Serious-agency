import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";

type Intercept = (to: string, commit: () => void) => void;
type RouterCtx = { path: string; navigate: (to: string) => void };

const Ctx = createContext<RouterCtx>({ path: "/", navigate: () => {} });
const InterceptCtx = createContext<React.MutableRefObject<Intercept | null>>({ current: null });
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const appPath = (pathname: string) => pathname.startsWith(BASE) ? pathname.slice(BASE.length) || "/" : pathname;
const browserPath = (path: string) => `${BASE}${path === "/" ? "/" : path}`;

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<string>(typeof window !== "undefined" ? appPath(window.location.pathname) : "/");
  const interceptRef = useRef<Intercept | null>(null);

  const navigate = useCallback(
    (to: string) => {
      if (to === appPath(window.location.pathname)) return;
      const commit = () => {
        window.history.pushState({}, "", browserPath(to));
        setPath(to);
      };
      if (interceptRef.current) interceptRef.current(to, commit);
      else commit();
    },
    []
  );

  useEffect(() => {
    const onPop = () => setPath(appPath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return (
    <InterceptCtx.Provider value={interceptRef}>
      <Ctx.Provider value={{ path, navigate }}>{children}</Ctx.Provider>
    </InterceptCtx.Provider>
  );
}

export function useRouter() {
  return useContext(Ctx);
}
export function useIntercept() {
  return useContext(InterceptCtx);
}

export function Link({
  to,
  children,
  className,
  onClick,
  ariaLabel,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}) {
  const { navigate } = useRouter();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onClick?.();
    navigate(to);
  };
  return (
    <a href={browserPath(to)} className={className} onClick={handle} aria-label={ariaLabel}>
      {children}
    </a>
  );
}
