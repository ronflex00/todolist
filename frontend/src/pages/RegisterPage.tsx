import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(name, email, password);
      navigate("/");
    } catch (err: unknown) {
      const anyErr = err as any;
      const serverMessage = anyErr?.response?.data?.message;
      if (serverMessage) {
        if (serverMessage === "Email already in use") {
          setError("Cet e-mail est déjà utilisé.");
        } else {
          setError(serverMessage);
        }
      } else {
        setError("Impossible de créer le compte. Vérifie les informations.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-white to-blue-50 p-4 dark:from-slate-900 dark:via-slate-800 dark:to-brand-900">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-200/20 dark:bg-brand-900/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-200/20 dark:bg-blue-900/20 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      {/* Content */}
      <section className="relative w-full max-w-md rounded-3xl border border-brand-100/50 bg-white/95 p-8 shadow-card backdrop-blur transition dark:border-brand-700/50 dark:bg-slate-800/95 dark:shadow-card-dark animate-slideUp">
        <div className="text-center mb-6">
          <p className="text-4xl mb-2">🎉</p>
          <h1 className="font-heading text-3xl font-bold bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent dark:from-brand-400 dark:to-brand-300">
            Bienvenue
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Crée ton espace TaskFlow</p>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-400 mb-1.5">Nom</label>
            <input
              required
              placeholder="👤 Ton nom complet"
              className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-800 transition focus:border-brand-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:focus:border-brand-400"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-400 mb-1.5">Email</label>
            <input
              type="email"
              required
              placeholder="📧 exemple@email.com"
              className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-800 transition focus:border-brand-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:focus:border-brand-400"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-400 mb-1.5">Mot de passe</label>
            <input
              type="password"
              required
              minLength={6}
              placeholder="🔐 Min. 6 caractères"
              className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-800 transition focus:border-brand-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:focus:border-brand-400"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              💡 Utilise 6+ caractères, des chiffres et des symboles pour plus de sécurité
            </p>
          </div>

          {error ? (
            <p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-600 dark:bg-rose-900/20 dark:text-rose-400">
              ⚠️ {error}
            </p>
          ) : null}

          <button
            type="submit"
            className="w-full rounded-lg bg-gradient-to-r from-brand-600 to-brand-500 py-2.5 font-semibold text-white transition hover:shadow-lg active:scale-95 disabled:opacity-60 dark:from-brand-700 dark:to-brand-600"
            disabled={loading}
          >
            {loading ? "⏳ Création..." : "🎯 Créer mon compte"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Déjà un compte ?{" "}
          <Link className="font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300" to="/login">
            Se connecter
          </Link>
        </p>
      </section>
    </main>
  );
}
