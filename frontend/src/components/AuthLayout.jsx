import { CheckCircle2, KanbanSquare, ShieldCheck } from 'lucide-react';

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <main className="auth-shell">
      <section className="auth-panel">
        <div className="brand-mark">
          <KanbanSquare size={30} />
          <span>TaskFlow</span>
        </div>
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        <div className="auth-highlights" aria-label="Application strengths">
          <span>
            <ShieldCheck size={18} /> JWT secured
          </span>
          <span>
            <CheckCircle2 size={18} /> CRUD ready
          </span>
        </div>
      </section>
      <section className="auth-card">{children}</section>
    </main>
  );
};

export default AuthLayout;
