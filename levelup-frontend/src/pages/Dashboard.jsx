import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [habit, setHabit] = useState("");
  const [habits, setHabits] = useState([]);
  const [user, setUser] = useState(null);
  const [notice, setNotice] = useState("");
  const token = localStorage.getItem("token");
  const API = "https://levelup-backend-a659.onrender.com";
  const headers = { Authorization: `Bearer ${token}` };

  const getAvatar = (level) => {
    if (level >= 10) return "👑";
    if (level >= 5) return "🐉";
    if (level >= 3) return "🐣";
    return "🥚";
  };

  const fetchHabits = async () => {
    try {
      const res = await axios.get(`${API}/api/habits`, { headers });
      setHabits(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchUser = async () => {
    try {
      const res = await axios.get(`${API}/api/user/me`, { headers });
      setUser(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchHabits();
    fetchUser();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const addHabit = async (event) => {
    event.preventDefault();
    if (!habit.trim()) return;

    try {
      const res = await axios.post(`${API}/api/habits`, { title: habit }, { headers });
      setHabits([...habits, res.data]);
      setHabit("");
      setNotice("Habit added");
      setTimeout(() => setNotice(""), 2200);
    } catch (error) {
      console.log(error);
    }
  };

  const completeHabit = async (id) => {
    try {
      await axios.put(`${API}/api/habits/${id}/complete`, {}, { headers });
      setNotice("+10 XP earned");
      setTimeout(() => setNotice(""), 2200);
      fetchHabits();
      fetchUser();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteHabit = async (id) => {
    try {
      await axios.delete(`${API}/api/habits/${id}`, { headers });
      fetchHabits();
    } catch (error) {
      console.log(error);
    }
  };

  const level = user?.level || 1;
  const xp = user?.totalXP || 0;
  const xpProgress = xp % 100;
  const bestStreak = habits.reduce((best, item) => Math.max(best, item.streak || 0), 0);

  return (
    <main className="min-h-screen px-3 py-3 sm:px-5 sm:py-5 lg:px-8 lg:py-7">
      {notice && (
        <div className="fixed right-5 top-5 z-50 rounded-xl border border-emerald-400/20 bg-[#151923] px-4 py-3 text-sm font-semibold text-emerald-300 shadow-2xl">
          {notice}
        </div>
      )}

      <div className="mx-auto flex min-h-[calc(100vh-24px)] max-w-[1400px] overflow-hidden rounded-[24px] border border-white/[0.07] bg-[#0e1015] shadow-2xl shadow-black/30 sm:min-h-[calc(100vh-40px)] lg:min-h-[calc(100vh-56px)]">
        <aside className="hidden w-[220px] shrink-0 flex-col border-r border-white/[0.06] px-5 py-6 md:flex">
          <div className="flex items-center gap-3 px-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500 text-lg font-bold shadow-lg shadow-violet-500/20">L</div>
            <span className="font-[Manrope] text-lg font-bold">LevelUp</span>
          </div>

          <nav className="mt-10 space-y-2">
            <button className="flex h-11 w-full items-center gap-3 rounded-xl bg-violet-500/[0.12] px-3 text-sm font-semibold text-violet-300">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-violet-500 text-xs">▦</span>
              Dashboard
            </button>
          </nav>

          <div className="mt-auto">
            <div className="mb-4 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#7d818e]">Current level</p>
                  <p className="mt-1 font-[Manrope] text-xl font-bold">Level {level}</p>
                </div>
                <span className="text-3xl">{getAvatar(level)}</span>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-[#9a9dab] transition hover:bg-white/[0.04] hover:text-white"
            >
              <span className="text-lg">↪</span>
              Sign out
            </button>
          </div>
        </aside>

        <section className="min-w-0 flex-1 overflow-y-auto">
          <header className="flex h-[76px] items-center justify-between border-b border-white/[0.06] px-5 sm:px-8">
            <div className="flex items-center gap-3 md:hidden">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-violet-500 font-bold">L</div>
              <span className="font-[Manrope] font-bold">LevelUp</span>
            </div>
            <div className="hidden md:block">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#686c79]">Overview</p>
              <p className="mt-1 text-sm text-[#aeb1bd]">Keep your momentum going</p>
            </div>
            <button
              onClick={logout}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-sm text-[#aeb1bd] md:hidden"
              aria-label="Sign out"
            >
              ↪
            </button>
            <div className="hidden items-center gap-3 rounded-full border border-white/[0.07] bg-white/[0.025] py-1.5 pl-1.5 pr-3 md:flex">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-[#252936] text-sm">{getAvatar(level)}</div>
              <span className="text-sm font-semibold">Level {level}</span>
            </div>
          </header>

          <div className="mx-auto max-w-[1080px] px-5 py-7 sm:px-8 sm:py-9">
            <div className="grid gap-4 lg:grid-cols-[1.55fr_.75fr]">
              <section className="relative overflow-hidden rounded-[22px] border border-white/[0.07] bg-[linear-gradient(135deg,#171927_0%,#11131b_100%)] p-6 sm:p-7">
                <div className="absolute -right-16 -top-20 h-48 w-48 rounded-full border border-violet-300/[0.08]" />
                <div className="relative flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#9da1af]">Level progress</p>
                    <h1 className="mt-2 font-[Manrope] text-3xl font-bold tracking-tight sm:text-4xl">Level {level}</h1>
                  </div>
                  <div className="grid h-20 w-20 place-items-center rounded-full border border-violet-300/10 bg-violet-500/[0.08] text-4xl sm:h-24 sm:w-24 sm:text-5xl">
                    {getAvatar(level)}
                  </div>
                </div>
                <div className="mt-7">
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="text-[#8d919f]">{xp} total XP</span>
                    <span className="font-semibold text-violet-300">{xpProgress} / 100 XP</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-violet-300 shadow-[0_0_14px_rgba(139,124,246,.45)] transition-all duration-700"
                      style={{ width: `${xpProgress}%` }}
                    />
                  </div>
                </div>
              </section>

              <section className="grid grid-cols-2 gap-4 lg:grid-cols-1">
                <div className="rounded-[22px] border border-white/[0.07] bg-[#13151b] p-5">
                  <p className="text-xs font-medium text-[#858996]">Active habits</p>
                  <p className="mt-3 font-[Manrope] text-3xl font-bold">{habits.length}</p>
                </div>
                <div className="rounded-[22px] border border-white/[0.07] bg-[#13151b] p-5">
                  <p className="text-xs font-medium text-[#858996]">Best streak</p>
                  <p className="mt-3 font-[Manrope] text-3xl font-bold"><span className="mr-1 text-xl">🔥</span>{bestStreak}</p>
                </div>
              </section>
            </div>

            <section className="mt-6">
              <div className="mb-4 flex items-end justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-300">My habits</p>
                  <h2 className="mt-1 font-[Manrope] text-2xl font-bold">Today’s routine</h2>
                </div>
                <span className="text-sm text-[#737785]">{habits.length} total</span>
              </div>

              <form onSubmit={addHabit} className="mb-5 flex flex-col gap-3 rounded-[18px] border border-white/[0.07] bg-[#13151b] p-3 sm:flex-row">
                <input
                  type="text"
                  value={habit}
                  onChange={(event) => setHabit(event.target.value)}
                  placeholder="What do you want to build?"
                  className="h-12 min-w-0 flex-1 rounded-xl border border-transparent bg-white/[0.035] px-4 text-sm text-white placeholder:text-[#626671] transition focus:border-violet-400/50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-12 rounded-xl bg-violet-500 px-5 text-sm font-bold text-white shadow-lg shadow-violet-500/15 transition hover:-translate-y-0.5 hover:bg-violet-400"
                >
                  + Add habit
                </button>
              </form>

              {habits.length === 0 ? (
                <div className="grid min-h-52 place-items-center rounded-[22px] border border-dashed border-white/[0.09] bg-white/[0.015] text-center">
                  <div>
                    <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-violet-500/10 text-xl">＋</div>
                    <p className="mt-4 font-semibold">No habits yet</p>
                    <p className="mt-1 text-sm text-[#777b88]">Add one above and start your streak.</p>
                  </div>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {habits.map((item) => (
                    <article
                      key={item._id}
                      className="group rounded-[20px] border border-white/[0.07] bg-[#13151b] p-5 transition hover:-translate-y-1 hover:border-violet-400/20 hover:bg-[#161820]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-500/[0.12] text-lg text-violet-300">✓</div>
                        <button
                          onClick={() => deleteHabit(item._id)}
                          className="grid h-8 w-8 place-items-center rounded-lg text-[#686c79] opacity-100 transition hover:bg-rose-400/10 hover:text-rose-300 sm:opacity-0 sm:group-hover:opacity-100"
                          aria-label={`Delete ${item.title}`}
                        >
                          ×
                        </button>
                      </div>
                      <h3 className="mt-5 truncate font-[Manrope] text-lg font-bold" title={item.title}>{item.title}</h3>
                      <p className="mt-2 text-sm text-[#858996]">🔥 {item.streak || 0} day streak</p>
                      <button
                        onClick={() => completeHabit(item._id)}
                        className="mt-5 h-11 w-full rounded-xl border border-emerald-400/15 bg-emerald-400/[0.08] text-sm font-bold text-emerald-300 transition hover:border-emerald-400/30 hover:bg-emerald-400/[0.13]"
                      >
                        Complete +10 XP
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Dashboard;
