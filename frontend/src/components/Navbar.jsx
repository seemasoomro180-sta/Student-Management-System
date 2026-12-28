
import { UserRound } from "lucide-react";

function Navbar() {
  return (

    <header className="w-full min-h-20 bg-[#fffefa] border-b border-[#e5e1d2] px-4 py-4 sm:px-6 md:px-8">

      <div className="flex items-center justify-between gap-3">

        <div className="min-w-0">

          <p className="text-sm font-bold uppercase tracking-widest text-[#737b4b]">
  SkillHub
</p>

          <h2 className="mt-1 text-base sm:text-lg md:text-xl font-bold text-[#414632]">
            Student Management System
          </h2>

          <p className="mt-1 text-xs sm:text-sm text-[#858675]">
            Computer & IT Training Center
          </p>

        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          <div className="rounded-full bg-[#eeede3] p-2 sm:p-3">
            <UserRound
              size={20}
              className="text-[#737b4b]"
            />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-[#414632]">
              Admin
            </p>

            <p className="text-xs text-[#858675]">
              Administrator
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;
