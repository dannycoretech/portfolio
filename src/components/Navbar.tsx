import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const routes = [
    ["/", "Home"],
    ["/projects", "Projects"],
    ["/about", "About"],
    ["/contacts", "Contacts"],
  ];

  const location = useLocation().pathname;

  return (
    <>
      <div className="sm:h-0 h-24"></div>
      <div className="fixed inset-x-0 bottom-0 z-50 flex w-full items-end justify-center bg-linear-to-t from-gray-900 via-gray-900 to-transparent h-30 pb-6 pt-6">
        <nav
          className="group relative flex max-w-full gap-1 sm:gap-4"
          aria-describedby="nav-hint"
        >
          <span
            id="nav-hint"
            role="tooltip"
            className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded px-3 py-1 text-center text-sm opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
          >
            Hint: arrow keys or scroll wheel to navigate
          </span>
          {routes.map((e) => {
            var extraClass = "mt-2 hover:-translate-y-[2px] ";
            const index = routes.indexOf(e);
            if (location === e[0]) {
              extraClass = "mb-2";
            }
            return (
              <>
                {index !== 0 ? "|" : ""}
                <div
                  className={
                    "transition-all duration-300 underline " + extraClass
                  }
                  key={index}
                >
                  <Link to={e[0]}>{e[1]}</Link>
                </div>
              </>
            );
          })}
        </nav>
      </div>
    </>
  );
}

export default Navbar;
