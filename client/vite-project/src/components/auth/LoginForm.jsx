const LoginForm = () => {
  return (
    <div className="w-full max-w-md bg-slate-900 rounded-2xl shadow-xl p-8">
      <h1 className="text-3xl font-bold text-white mb-6">
        Welcome Back
      </h1>

      <form className="space-y-4">

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded-lg bg-slate-800 text-white outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded-lg bg-slate-800 text-white outline-none"
        />

        <button
          className="w-full bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-lg"
        >
          Login
        </button>

      </form>
    </div>
  );
};

export default LoginForm;