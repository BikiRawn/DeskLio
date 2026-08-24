import type {Cards} from "../type/type.tsx"

type CarddataType = {
  carddata:Cards[]
}

function StatCard({carddata}: CarddataType) {

  return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {carddata.map((card) => (
            <div key={card.title} className="group relative overflow-hidden cursor-pointer bg-card p-6 rounded-xl border border-border/50 shadow-sm hover:shadow-lg hover:shadow-blue-500/10 hover:border-blue-500/50 transition-all duration-300 ease-out">

              {/* Decorative glow */}
              <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-primary/15 dark:bg-[#29292B]/80 blur-2xl pointer-events-none" />

              <div className="relative flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium tracking-wide text-[#3F3F47] dark:text-[#ffffff]">{card.title}</p>
                  <h2 className="text-3xl font-bold text-foreground mt-2 tracking-tight">{card.value}</h2>
                  <p className="text-xs dark:text-[#9F9FA9] text-[#71717B] mt-1">{card.content}</p>
                </div>
                <div className="text-muted-foreground/70 text-lg">{card.icon}</div>
              </div>

              {/* Decorative indicator bar */}
              <div className="relative mt-4 flex items-center gap-1.5">
                {/* <span className="w-1.5 h-1.5 rounded-full bg-primary/60" /> */}
                <span className="h-0.75 flex-1 rounded-full bg-linear-to-r from-muted-foreground/40 to-transparent" />
              </div>
            </div>

          ))}
        </div>
    )
}

export default StatCard
