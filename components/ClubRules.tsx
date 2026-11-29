const rules = [
  {
    title: "Вход в клуб",
    text: "Гостям в состоянии алкогольного или наркотического опьянения отказываем во входе.",
  },
  {
    title: "Бережное отношение к технике",
    text: "Не бейте по столу, периферии и монитору, не кладите ноги на стол и не вставайте на кресло. Не переключайте провода самостоятельно — для подключения своих устройств позовите администратора. О поломках сообщайте до начала сессии.",
  },
  {
    title: "Личные аккаунты",
    text: "После завершения игры обязательно выйдите из личных аккаунтов.",
  },
  {
    title: "Без табака и алкоголя",
    text: "На всей территории клуба запрещены сигареты и любые алкогольные напитки.",
  },
  {
    title: "Чистота за ПК",
    text: "За игровым столом разрешены только напитки в закрытой таре и сухие снеки. Горячую и жирную еду (бургеры, шаурму, пиццу, соусы) можно есть только в лаунж-зоне.",
  },
  {
    title: "Порядок и тишина",
    text: "Играйте только в наушниках. Запрещены громкие крики, оскорбления гостей или персонала, сон за ПК и присутствие зрителей «за спиной».",
  },
  {
    title: "Бронь и оплата",
    text: "Бронь удерживается 15 минут. Активированные пакеты времени («Утро», «День», «Ночь») не ставятся на паузу, не делятся и не возвращаются на баланс.",
  },
];

export default function ClubRules() {
  return (
    <section id="rules" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-neon-cyan">
          Важно знать
        </p>
        <h2 className="section-title mt-3">
          Правила клуба <span className="text-neon-pink">/</span>
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/60">
          Простые правила помогают сохранить комфортную атмосферу и технику для всех гостей.
        </p>

        <ol className="mt-8 grid gap-3 md:grid-cols-2">
          {rules.map((rule, index) => (
            <li key={rule.title} className="glass flex gap-4 p-5">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-neon-cyan/10 font-display text-sm font-extrabold text-neon-cyan">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display font-bold">{rule.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{rule.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
