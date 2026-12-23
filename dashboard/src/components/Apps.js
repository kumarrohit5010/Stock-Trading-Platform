import React, { useMemo, useState } from "react";
import {
  AccountBalance,
  Assessment,
  AutoGraph,
  Code,
  OpenInNew,
  School,
  Search,
  ShowChart,
  Shield,
  StackedLineChart,
} from "@mui/icons-material";

const apps = [
  {
    name: "Kite",
    category: "Trading",
    provider: "Zerodha",
    description:
      "Trade stocks and markets with live prices, charts, and a streamlined order experience.",
    url: "https://kite.zerodha.com/",
    icon: ShowChart,
    accent: "blue",
  },
  {
    name: "Console",
    category: "Account",
    provider: "Zerodha",
    description:
      "Review portfolio reports, trade history, and account insights in one place.",
    url: "https://console.zerodha.com/",
    icon: Assessment,
    accent: "violet",
  },
  {
    name: "Coin",
    category: "Investing",
    provider: "Zerodha",
    description:
      "Explore direct mutual funds and track your long-term investments.",
    url: "https://coin.zerodha.com/",
    icon: AccountBalance,
    accent: "green",
  },
  {
    name: "Kite Connect",
    category: "Developer",
    provider: "Zerodha",
    description:
      "Build trading and investment tools using broker APIs and market data.",
    url: "https://zerodha.com/products/api/",
    icon: Code,
    accent: "slate",
  },
  {
    name: "Varsity",
    category: "Education",
    provider: "Zerodha",
    description:
      "Learn investing and trading concepts through free, structured lessons.",
    url: "https://zerodha.com/varsity/",
    icon: School,
    accent: "amber",
  },
  {
    name: "Sensibull",
    category: "Trading",
    provider: "Partner",
    description:
      "Explore options strategies, analyze positions, and understand market scenarios.",
    url: "https://sensibull.com/",
    icon: AutoGraph,
    accent: "teal",
  },
  {
    name: "Streak",
    category: "Trading",
    provider: "Partner",
    description:
      "Create and backtest rule-based trading strategies without writing code.",
    url: "https://streak.zerodha.com/",
    icon: StackedLineChart,
    accent: "orange",
  },
  {
    name: "smallcase",
    category: "Investing",
    provider: "Partner",
    description:
      "Discover themed baskets of stocks and exchange-traded funds.",
    url: "https://www.smallcase.com/",
    icon: ShowChart,
    accent: "pink",
  },
  {
    name: "Tijori",
    category: "Research",
    provider: "Partner",
    description:
      "Explore company, sector, and supply-chain research for listed businesses.",
    url: "https://www.tijorifinance.com/",
    icon: Search,
    accent: "indigo",
  },
  {
    name: "Ditto",
    category: "Insurance",
    provider: "Partner",
    description:
      "Explore life and health insurance guidance from an independent advisor.",
    url: "https://joinditto.in/",
    icon: Shield,
    accent: "cyan",
  },
];

const categories = [
  "All apps",
  "Trading",
  "Investing",
  "Research",
  "Education",
  "Developer",
  "Account",
  "Insurance",
];

const Apps = () => {
  const [activeCategory, setActiveCategory] = useState("All apps");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredApps = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return apps.filter((app) => {
      const matchesCategory =
        activeCategory === "All apps" || app.category === activeCategory;
      const matchesQuery =
        !query ||
        `${app.name} ${app.category} ${app.description}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section className="apps-page">
      <header className="apps-heading">
        <div>
          <p className="apps-eyebrow">Your trading ecosystem</p>
          <h1>Apps</h1>
          <p className="apps-intro">
            Explore tools for trading, investing, research, and learning.
          </p>
        </div>
        <div className="apps-count">
          <span>{apps.length}</span>
          <span>tools</span>
        </div>
      </header>

      <div className="apps-toolbar">
        <div className="apps-categories" aria-label="Filter apps by category">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={
                activeCategory === category
                  ? "apps-category active"
                  : "apps-category"
              }
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        <label className="apps-search">
          <Search aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search apps"
            aria-label="Search apps"
          />
        </label>
      </div>

      {filteredApps.length > 0 ? (
        <div className="apps-grid">
          {filteredApps.map((app) => {
            const AppIcon = app.icon;

            return (
              <article
                className={`app-card app-card-${app.accent}`}
                key={app.name}
              >
                <div className="app-card-top">
                  <div className="app-icon">
                    <AppIcon aria-hidden="true" />
                  </div>
                  <span className="app-provider">{app.provider}</span>
                </div>

                <span className="app-card-category">{app.category}</span>
                <h2>{app.name}</h2>
                <p className="app-description">{app.description}</p>

                <a
                  className="app-open-link"
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open app
                  <OpenInNew aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="apps-empty">
          <Search aria-hidden="true" />
          <h2>No apps found</h2>
          <p>Try a different search or category.</p>
        </div>
      )}
    </section>
  );
};

export default Apps;
