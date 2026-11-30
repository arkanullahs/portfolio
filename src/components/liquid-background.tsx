export function LiquidBackground() {
    return (
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10" style={{
            background: "radial-gradient(ellipse at 0% 0%, var(--orb-1), transparent 44%), radial-gradient(ellipse at 100% 48%, var(--orb-2), transparent 42%), radial-gradient(ellipse at 40% 100%, var(--orb-3), transparent 38%)",
        }} />
    );
}
