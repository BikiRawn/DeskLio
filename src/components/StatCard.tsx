import type {Cards} from "../type/type.tsx"

type CarddataType = {
  carddata:Cards[]
}

function StatCard({carddata}: CarddataType) {

  return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {carddata.map((card) => (
            <div key={card.title} className="group cursor-pointer bg-white dark:bg-(--zd12-color) p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-lg hover:shadow-blue-500/10 hover:border-blue-500/50 transition-all duration-300 ease-out">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium tracking-wide text-zinc-500 dark:text-(--zd5-color)/80 uppercase">{card.title}</p>
                  <h2 className="text-3xl font-bold text-(--zd1-color) mt-1 tracking-tight">{card.value}</h2>
                  <p className="text-xs text-zinc-400 dark:text-(--zd5-color)/60 mt-1">{card.content}</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-xl group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40 transition-colors">{card.icon}</div>
              </div>
            </div>

          ))}
        </div>
    )
}

export default StatCard
