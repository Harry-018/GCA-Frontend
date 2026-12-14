import React from "react";
import { Link } from "react-router-dom";
import Seo from "./Components/Seo.jsx";

const notauth = () => {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-5">
      <Seo title="Not Authorized" noindex path="/notauth" />
      <h1 className="text-xl">You are not authorized</h1>
      <Link
        className="rounded-2xl text-bone hover:shadow-2xl shadow-egg-dark duration-300 hover:scale-105 active:scale-95 bg-swamp-green py-2 px-5"
        to="/"
      >
        Home
      </Link>
    </div>
  );
};

export default notauth;
