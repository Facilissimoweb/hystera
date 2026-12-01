import PropTypes from "prop-types";
import { ArrowLeft, ExternalLink } from "lucide-react";

function PrivacyPage({ onBack }) {
  return (
    <article className="privacy-page mx-auto min-h-screen max-w-md px-5 pb-12 pt-6">
      <button
        className="font-ui mb-8 flex items-center gap-2 rounded-full py-2 pr-3 text-xs opacity-65 transition hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        onClick={onBack}
        type="button"
      >
        <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.5} />
        Torna a HYSTERA
      </button>

      <header className="mb-8">
        <p className="font-ui mb-2 text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
          Informazioni e trasparenza
        </p>
        <h1 className="font-display text-3xl">Privacy e cookie</h1>
        <p className="font-ui mt-3 text-xs opacity-50">
          Ultimo aggiornamento: 1 dicembre 2026
        </p>
      </header>

      <aside
        className="mb-8 rounded-2xl border border-amber-300/30 bg-amber-200/5 p-4"
        role="note"
      >
        <p className="font-ui text-xs font-medium text-amber-100">
          Bozza non definitiva — da completare prima della pubblicazione
        </p>
        <p className="font-literary mt-2 text-xs leading-5 text-amber-50/75">
          Il titolare del trattamento e il luogo/sede sono ancora da definire.
          Le informazioni sui fornitori e sulla conservazione vanno verificate
          prima di considerare questa informativa definitiva.
        </p>
      </aside>

      <div className="space-y-8">
        <section>
          <h2 className="font-display text-lg">Chi cura il progetto</h2>
          <p className="font-literary mt-2 text-sm leading-7 opacity-75">
            HYSTERA è un progetto curato da M. Teresa Rogani ed Elena Angelini.
            Il titolare del trattamento e la relativa sede o luogo di
            stabilimento devono essere ancora identificati.
          </p>
          <p className="font-literary mt-3 text-sm leading-7 opacity-75">
            Per richieste relative ai dati personali puoi scrivere a{" "}
            <a
              className="text-[var(--accent)] underline underline-offset-4"
              href="mailto:mariateresarogani@gmail.com"
            >
              mariateresarogani@gmail.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg">Quali dati trattiamo</h2>
          <ul className="font-literary mt-3 list-disc space-y-2 pl-5 text-sm leading-6 opacity-75">
            <li>
              Per creare e usare un account: indirizzo email, credenziali
              gestite dal servizio di autenticazione e pseudonimo facoltativo.
            </li>
            <li>
              Se scegli di completarli, il link al profilo Substack e
              l’immagine avatar sono pubblici e possono comparire accanto ai
              tuoi scritti pubblici.
            </li>
            <li>
              Per il Quaderno: fase, titolo e contenuto degli scritti, data di
              creazione e scelta di visibilità (pubblico o privato).
            </li>
            <li>
              Per le Risonanze: pseudonimo, testo del messaggio e data di
              creazione.
            </li>
            <li>
              I fornitori tecnici possono trattare dati di connessione e log
              necessari a erogare e proteggere i rispettivi servizi.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-lg">
            Come sono visibili gli scritti
          </h2>
          <p className="font-literary mt-2 text-sm leading-7 opacity-75">
            Gli scritti impostati come privati sono destinati al Quaderno
            dell’account che li ha creati. Gli scritti pubblici e le relative
            Risonanze sono visibili a chiunque visiti il sito; il loro contenuto
            potrebbe essere copiato o reso accessibile da terzi. L’email
            dell’account non viene mostrata accanto agli scritti. Se aggiungi
            un link Substack o un avatar al profilo, questi saranno visibili
            accanto agli scritti pubblici. Puoi eliminare i tuoi scritti e le
            tue Risonanze dall’app.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg">
            Finalità e base del trattamento
          </h2>
          <p className="font-literary mt-2 text-sm leading-7 opacity-75">
            I dati dell’account e i contenuti sono usati per autenticarti,
            custodire il Quaderno e offrire le funzioni che scegli di usare.
            Rendere pubblico uno scritto è una scelta esplicita dell’autore. I
            dati tecnici possono essere trattati dai fornitori per il
            funzionamento, la sicurezza e la prevenzione degli abusi. La
            definizione delle basi giuridiche e dei relativi tempi di
            conservazione deve essere confermata dal titolare prima della
            pubblicazione definitiva.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg">Servizi esterni</h2>
          <p className="font-literary mt-2 text-sm leading-7 opacity-75">
            L’app usa Supabase per autenticazione, database e archiviazione
            delle immagini profilo e Vercel per l’hosting. Il link Substack è
            soltanto un collegamento pubblico: non vengono richieste credenziali
            Substack né sincronizzati contenuti. Se lo apri, Substack tratta i
            dati secondo la propria informativa. I font Cinzel, Lora e Plus
            Jakarta Sans sono richiesti a Google Fonts: il browser contatta i
            server di Google e comunica i normali dati tecnici della
            connessione. Le aree geografiche di trattamento, i tempi di
            conservazione dei log e gli eventuali trasferimenti internazionali
            devono essere verificati nelle impostazioni e nei termini dei
            fornitori.
          </p>
          <div className="font-ui mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[10px]">
            <a
              className="inline-flex items-center gap-1 text-[var(--accent)] underline underline-offset-4"
              href="https://supabase.com/privacy"
              rel="noreferrer"
              target="_blank"
            >
              Privacy Supabase <ExternalLink aria-hidden="true" size={11} />
            </a>
            <a
              className="inline-flex items-center gap-1 text-[var(--accent)] underline underline-offset-4"
              href="https://vercel.com/legal/privacy-policy"
              rel="noreferrer"
              target="_blank"
            >
              Privacy Vercel <ExternalLink aria-hidden="true" size={11} />
            </a>
            <a
              className="inline-flex items-center gap-1 text-[var(--accent)] underline underline-offset-4"
              href="https://policies.google.com/privacy"
              rel="noreferrer"
              target="_blank"
            >
              Privacy Google <ExternalLink aria-hidden="true" size={11} />
            </a>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg">
            Cookie e archiviazione locale
          </h2>
          <p className="font-literary mt-2 text-sm leading-7 opacity-75">
            Questa versione non integra cookie pubblicitari, strumenti di
            analytics o tracciamento. Supabase conserva nel localStorage del
            browser i dati tecnici della sessione di accesso; anche la chiusura
            di questo avviso viene ricordata nel browser. Queste memorizzazioni
            servono alle funzioni richieste e non sono usate per profilazione. I
            Google Fonts sono caricati da un servizio esterno come descritto
            sopra.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg">
            Conservazione e cancellazione
          </h2>
          <p className="font-literary mt-2 text-sm leading-7 opacity-75">
            Puoi eliminare singoli scritti e Risonanze dall’app oppure
            cancellare autonomamente l’account dal tuo Quaderno. La cancellazione
            dell’account rimuove anche i contenuti a esso associati. I tempi
            tecnici di eliminazione e quelli di conservazione di eventuali copie
            di sicurezza devono essere confermati con i fornitori prima di
            finalizzare l’informativa.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg">I tuoi diritti</h2>
          <p className="font-literary mt-2 text-sm leading-7 opacity-75">
            Puoi chiedere accesso, rettifica, cancellazione o limitazione dei
            dati e opporti ai trattamenti nei casi previsti dalla legge. Puoi
            inoltre rivolgerti all’autorità di controllo competente. Per
            esercitare i tuoi diritti o fare domande, contatta il recapito email
            riportato in questa pagina.
          </p>
        </section>
      </div>
    </article>
  );
}

PrivacyPage.propTypes = {
  onBack: PropTypes.func.isRequired,
};

export default PrivacyPage;
