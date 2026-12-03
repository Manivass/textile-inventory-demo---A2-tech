import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [login, setLogin] = useState(true);

  //   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  //     e.preventDefault();
  //     // Connect your authentication API here
  //   };

  return (
    <div className="min-h-screen w-full bg-base-100 flex flex-col lg:flex-row">
      {/* LEFT SIDE - BRANDING */}
      <section
        className="relative flex min-h-[380px] w-full flex-col justify-center
        overflow-hidden bg-[#071D35] px-7 py-10 text-white
        sm:px-12 lg:min-h-screen lg:w-1/2 lg:px-16 xl:px-20"
      >
        {/* Background decoration */}
        <div
          className="pointer-events-none absolute -right-32 -top-32
          h-96 w-96 rounded-full border border-cyan-400/10"
        />
        <div
          className="pointer-events-none absolute -bottom-40 -left-32
          h-96 w-96 rounded-full border border-cyan-400/10"
        />

        {/* Logo */}
        <div className="relative mb-12 flex items-center gap-3 lg:mb-16">
          <div
            className="flex h-11 w-11 items-center justify-center
            rounded-xl border border-cyan-300/20 bg-cyan-400/10"
          >
            <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8">
              <path
                d="M7 10L18 5L27 12L22 23L12 29L7 20Z"
                stroke="#67E8F9"
                strokeWidth="2"
              />
              <path
                d="M17 14L29 9L34 17L29 29L19 34L14 26Z"
                stroke="#67E8F9"
                strokeWidth="2"
                opacity=".6"
              />
            </svg>
          </div>

          <h1 className="text-2xl font-bold tracking-tight">
            Manivass<span className="text-cyan-300"> Textile - Demo</span>
          </h1>
        </div>

        {/* Hero Content */}
        <div className="relative max-w-xl">
          <p
            className="mb-3 text-sm font-semibold tracking-wider
            text-teal-300 sm:text-base"
          >
            Smart Textile ERP
          </p>

          <h2
            className="text-3xl font-bold leading-tight tracking-tight
            sm:text-4xl xl:text-[46px]"
          >
            All-in-one platform for inventory, production, & supply chain
          </h2>

          <p
            className="mt-5 max-w-md text-base leading-relaxed text-slate-400
            sm:text-lg"
          >
            Transforming the future of textile management
          </p>

          {/* Features */}
          <div className="mt-8 flex flex-col gap-5">
            <Feature icon="inventory" text="Real-time inventory tracking" />

            <Feature icon="production" text="Automated production workflows" />

            <Feature icon="analytics" text="Smart supply chain analytics" />
          </div>
        </div>

        <p
          className="relative mt-12 text-xs text-slate-500 lg:absolute
          lg:bottom-8 lg:left-16"
        >
          © 2026 TexMind. All rights reserved.
        </p>
      </section>

      {/* RIGHT SIDE - LOGIN */}
      <section
        className="flex w-full flex-1 items-center justify-center
        bg-[#F8FAFC] px-6 py-14 sm:px-12 lg:w-1/2 lg:px-16"
      >
        <div className="w-full max-w-md">
          {/* Heading */}
          <div className="mb-9 text-center">
            <h2
              className="text-3xl font-bold tracking-tight text-slate-900
              sm:text-4xl"
            >
              Welcome {login ? "back" : "to TexMind"}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {login ? "Login to" : "Signup"} your TexMind account
            </p>
          </div>

          {/* Login Form */}
          <form className="space-y-5">
            {!login && (
              <div>
                <label
                  className="mb-2 block text-sm font-semibold
                text-slate-700 "
                >
                  Name
                </label>

                <label
                  className="input input-bordered flex h-12 w-full
                items-center gap-3 rounded-xl border-slate-200 bg-white
                 focus-within:outline-2
                focus-within:outline-cyan-600"
                >
                  <input
                    type="email"
                    placeholder="Enter your Name"
                    className="input input-ghost w-full grow
                bg-transparent text-md text-black
                placeholder:text-black
                focus:outline-none"
                    required
                  />

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5 text-slate-400"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                  </svg>
                </label>
              </div>
            )}
            {/* Email */}
            <div>
              <label
                className="mb-2 block text-sm font-semibold
                text-slate-700 "
              >
                Work Email
              </label>

              <label
                className="flex h-12 w-full items-center gap-3
  rounded-xl border border-slate-200 bg-white px-3
  focus-within:border-cyan-600"
              >
                <input
                  type="email"
                  placeholder="Enter your work email"
                  className="input input-ghost w-full grow
                bg-transparent text-md text-black
                placeholder:text-slate-400
                focus:outline-none"
                  required
                />

                <svg
                  className="h-5 w-5 text-slate-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </label>
            </div>

            {/* Password */}
            <div>
              <label
                className="mb-2 block text-md font-semibold
                text-slate-700"
              >
                Password
              </label>

              <label
                className="flex h-12 w-full items-center gap-3
  rounded-xl border border-slate-200 bg-white px-3
  focus-within:border-cyan-600"
              >
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="input input-ghost w-full grow
                bg-transparent text-md text-black
                placeholder:text-slate-400
                focus:outline-none"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 transition hover:text-slate-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-5 w-5"
                    >
                      <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                      <path
                        d="M9.9 5.2A10.8 10.8 0 0 1 12 5
                        c5 0 9 4.5 10 7-0.4 1-1.2 2.2-2.4 3.4
                        M6.2 6.2C3.8 7.8 2.4 10.1 2 12
                        c1 2.5 5 7 10 7 1 0 2-.2 2.9-.5"
                      />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-5 w-5"
                    >
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </label>
            </div>

            {/* Remember & Forgot */}
            <div
              className="flex flex-wrap items-center
              justify-between gap-3 text-sm"
            >
              <label
                className="flex cursor-pointer items-center gap-2
                text-slate-600"
              >
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="checkbox checkbox-sm checkbox-info"
                />
                Remember me
              </label>

              <span
                className="font-medium text-[#12627D]
                transition hover:text-cyan-700"
              >
                Forgot password?
              </span>
            </div>

            {/* Submit */}
            <Link
              to={"/"}
              type="submit"
              className="btn h-12 min-h-12 w-full rounded-full
                border-none bg-[#12627D] text-sm font-semibold
                text-white shadow-md transition-all
                hover:-translate-y-0.5 hover:bg-[#0D5069]
                hover:shadow-lg"
            >
              {login ? "Login" : "Sign Up"}
            </Link>
          </form>

          {/* Register */}
          <p className="mt-7 text-center text-sm text-slate-600">
            {login ? "Don't have an account?" : "already have an account?"}
            <span
              onClick={() => setLogin(!login)}
              className="font-semibold text-[#12627D] cursor-pointer
              hover:underline"
            >
              {login ? "Create an Account" : "Sign In"}
            </span>
          </p>
        </div>
      </section>
    </div>
  );
};

function Feature({
  icon,
  text,
}: {
  icon: "inventory" | "production" | "analytics";
  text: string;
}) {
  const icons = {
    inventory: (
      <>
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M8 9h8M8 13h5M8 16h3" />
      </>
    ),
    production: (
      <>
        <circle cx="12" cy="5" r="2" />
        <circle cx="6" cy="19" r="2" />
        <circle cx="18" cy="19" r="2" />
        <path d="M12 7v5M6 17v-3h12v3" />
      </>
    ),
    analytics: (
      <>
        <path d="M3 17l6-6 4 3 8-9" />
        <path d="M15 5h6v6" />
      </>
    ),
  };

  return (
    <div className="flex items-center gap-4">
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center
        rounded-lg border border-cyan-400/20 bg-cyan-400/10
        text-cyan-300"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          {icons[icon]}
        </svg>
      </div>

      <span className="text-sm font-medium text-slate-300">{text}</span>
    </div>
  );
}

export default Login;
