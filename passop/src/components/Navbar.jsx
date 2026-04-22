import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white">
      <div className="mycontainer flex items-center justify-between px-4 py-5 h-14">
        <div className="logo font-bold text-2xl">
          <span className="text-green-700">/ &lt;</span>
          <span>Pass</span>
          <span className="text-green-700">OP/ &gt;</span>
        </div>
        <a
          className="text-white bg-green-700 flex gap-2 my-5 rounded-full justify-center items-center ring-1 ring-white px-2 py-1"
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
        >
          <img width={35} height={35} className="invert" src="/icons/github.png" alt="GitHub" />
          <span className="font-bold px-4">Github</span>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
