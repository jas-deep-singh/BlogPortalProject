import React from "react";
import { Button } from "../index";
import { Link } from "react-router-dom";

function Banner() {
  return (
    <section className="bg-[#1e293b] text-white py-20 px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold">
            Welcome to <span className="text-purple-500 underline">BlogPortal</span>
          </h1>
          <p className="mt-4 text-gray-300 text-lg">
            Write what you love, read what inspires you. <br />
            Discover blogs, connect with minds like yours.
          </p>
        </div>
        <div className="flex flex-col md:items-end gap-4">
          <Link to={"/signin"}>
            <Button className="w-full py-3 px-6">
              Register Now
            </Button>
          </Link>
          <Link to={"/login"}>
            <Button className="w-full py-3 px-6 bg-transparent border-2 border-purple-500">
              Already a User ? Login
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Banner;