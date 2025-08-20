"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useForm } from "react-hook-form";
import { PlusCircle, Search, Trash2, CalendarDays, Sun, Moon } from "lucide-react";

interface LiveEvent {
  id: string;
  title: string;
  date: string;
}

const LS_KEY = "live_events";

function loadEvents(): LiveEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(LS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.error("Failed to load events:", err);
    return [];
  }
}

type EventFormValues = {
  title: string;
  date: string;
};

export default function LiveEventsPage() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<EventFormValues>();
  const [events, setEvents] = useState<LiveEvent[]>([]);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Load events once
  useEffect(() => {
    setEvents(loadEvents());
    // Load theme preference
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // Persist events in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(events));
    } catch (err) {
      console.error("Failed to save events:", err);
    }
  }, [events]);

  // Theme toggle
  const toggleTheme = () => {
    setDarkMode((prev) => {
      const newMode = !prev;
      if (newMode) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
      return newMode;
    });
  };

  const addEvent = useCallback((data: EventFormValues) => {
    const newEvent: LiveEvent = {
      id: Date.now().toString(),
      title: data.title.trim(),
      date: data.date,
    };
    setEvents((prev) => [newEvent, ...prev]);
    reset();
  }, [reset]);

  const removeEvent = useCallback((id: string) => {
    setEvents((prev) => prev.filter(e => e.id !== id));
  }, []);

  // Efficient filtering
  const visibleEvents = useMemo(() => {
    if (!search.trim()) return events;
    const q = search.toLowerCase();
    return events.filter(e => e.title.toLowerCase().includes(q));
  }, [events, search]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-black transition-colors duration-500 p-4">
      <div className="w-full max-w-4xl border-2 border-gray-300 dark:border-gray-700 rounded-2xl shadow-xl p-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur space-y-10 transition-colors duration-500">
        
        {/* Header */}
        <header className="flex justify-between items-center">
          <div className="text-center w-full">
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              🎉 Live Events Manager
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Add, search, and manage your events</p>
          </div>
          <button
            onClick={toggleTheme}
            className="absolute top-6 right-6 p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:scale-105 transition"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-700" />}
          </button>
        </header>

        {/* Add Event Form */}
        <section className="p-6 rounded-2xl shadow-lg border bg-white/80 dark:bg-gray-800/80 backdrop-blur transition-colors">
          <h2 className="mb-4 text-lg font-semibold flex items-center gap-2 text-gray-800 dark:text-gray-100">
            <PlusCircle className="w-5 h-5 text-blue-600" />
            Add Event
          </h2>
          <form onSubmit={handleSubmit(addEvent)} className="space-y-4">
            <div>
              <label htmlFor="title" className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                Event Title *
              </label>
              <input
                id="title"
                type="text"
                placeholder="Enter event title"
                className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 outline-none transition dark:bg-gray-900 dark:text-gray-100 ${errors.title ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
                {...register("title", { required: "Title is required" })}
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="date" className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                Event Date *
              </label>
              <input
                id="date"
                type="date"
                className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 outline-none transition dark:bg-gray-900 dark:text-gray-100 ${errors.date ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
                {...register("date", { required: "Date is required" })}
              />
              {errors.date && (
                <p className="mt-1 text-sm text-red-500">{errors.date.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="px-4 py-2 text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow hover:opacity-90 transition font-medium"
            >
              Add Event
            </button>
          </form>
        </section>

        {/* Search */}
        <section>
          <label htmlFor="search" className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Search Events
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              id="search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Type to search events..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-400 outline-none transition border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        </section>

        {/* Event List */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-800 dark:text-gray-100">
            {search ? "Search Results" : "All Events"}{" "}
            <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
              ({visibleEvents.length} {visibleEvents.length === 1 ? "event" : "events"})
            </span>
          </h2>

          {visibleEvents.length === 0 ? (
            <p className="py-6 text-center text-gray-400 italic">
              {search ? "No matching events found." : "No events yet. Add your first one!"}
            </p>
          ) : (
            <ul className="space-y-4">
              {visibleEvents.map((e) => (
                <li 
                  key={e.id} 
                  className="flex items-center justify-between p-4 border rounded-xl shadow-sm bg-white/70 dark:bg-gray-800/70 hover:shadow-md transition backdrop-blur"
                >
                  <div className="flex items-center gap-3">
                    <CalendarDays className="w-6 h-6 text-blue-500" />
                    <div>
                      <h3 className="font-medium text-lg text-gray-800 dark:text-gray-100">{e.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(e.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeEvent(e.id)}
                    className="flex items-center gap-1 px-3 py-1 text-sm text-red-600 border border-red-200 dark:border-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 transition"
                    aria-label={`Delete ${e.title}`}
                  >
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
