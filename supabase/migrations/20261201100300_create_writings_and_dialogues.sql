create table if not exists public.writings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete cascade,
  author_name text not null default 'Anonimo'
    check (char_length(btrim(author_name)) between 1 and 60),
  phase text not null check (phase in ('nigredo', 'albedo', 'rubedo')),
  title text not null check (char_length(btrim(title)) between 1 and 160),
  content text not null check (char_length(btrim(content)) between 1 and 20000),
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists writings_public_phase_created_at_idx
  on public.writings (phase, created_at desc)
  where is_public = true;
create index if not exists writings_user_created_at_idx
  on public.writings (user_id, created_at desc);

alter table public.writings enable row level security;

grant select on public.writings to anon, authenticated;
grant insert, update, delete on public.writings to authenticated;

drop policy if exists "Public and own writings are readable" on public.writings;
create policy "Public and own writings are readable"
  on public.writings for select
  to anon, authenticated
  using (is_public or (select auth.uid()) = user_id);

drop policy if exists "Authenticated users create their own writings" on public.writings;
create policy "Authenticated users create their own writings"
  on public.writings for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Authors update their own writings" on public.writings;
create policy "Authors update their own writings"
  on public.writings for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Authors delete their own writings" on public.writings;
create policy "Authors delete their own writings"
  on public.writings for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create table if not exists public.dialogues (
  id uuid primary key default gen_random_uuid(),
  writing_id uuid not null references public.writings (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  author_name text not null default 'Anonimo'
    check (char_length(btrim(author_name)) between 1 and 60),
  content text not null check (char_length(btrim(content)) between 1 and 3000),
  created_at timestamptz not null default now()
);

create index if not exists dialogues_writing_created_at_idx
  on public.dialogues (writing_id, created_at);

alter table public.dialogues enable row level security;

grant select on public.dialogues to anon, authenticated;
grant insert, delete on public.dialogues to authenticated;

drop policy if exists "Public writings have readable dialogues" on public.dialogues;
create policy "Public writings have readable dialogues"
  on public.dialogues for select
  to anon, authenticated
  using (
    exists (
      select 1
      from public.writings
      where writings.id = dialogues.writing_id
        and writings.is_public = true
    )
  );

drop policy if exists "Authenticated users add dialogue to public writings" on public.dialogues;
create policy "Authenticated users add dialogue to public writings"
  on public.dialogues for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.writings
      where writings.id = dialogues.writing_id
        and writings.is_public = true
    )
  );

drop policy if exists "Authors delete their own dialogue" on public.dialogues;
create policy "Authors delete their own dialogue"
  on public.dialogues for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Seed writings have no owner and are read-only through the authenticated-user policies.
insert into public.writings (author_name, phase, title, content, is_public, created_at)
select samples.author_name, samples.phase, samples.title, samples.content, true, samples.created_at
from (
  values
    (
      'Marta R.',
      'nigredo',
      'La cucina alle sei',
      $sample1$La luce del frigorifero è l’unica ancora accesa. Sul tavolo c’è la tazza scheggiata di mio padre, quella che nessuno ha mai avuto il coraggio di buttare. La tengo tra le mani e il bordo freddo mi ricorda che anche le cose rotte sanno contenere qualcosa.

Fuori, il primo autobus passa senza fretta. Non ho dormito, ma per la prima volta non sto cercando una ragione per restare sveglia. Aspetto soltanto che il giorno trovi la strada fino alla finestra.$sample1$,
      '2025-11-18 00:00:00+00'::timestamptz
    ),
    (
      'Nina',
      'nigredo',
      'Quello che resta nella scatola',
      $sample2$Ho svuotato il cassetto dei documenti e ho trovato la ricevuta di un albergo sul mare. Sul retro, la sua grafia dice: «torniamo qui in primavera». La primavera è passata tre volte e la carta ha perso il colore del sole.

Non so se conservarla sia fedeltà o soltanto una forma elegante di rimandare. Per ora la lascio sul tavolo, accanto alle chiavi. Ci sono pesi che si spostano prima di riuscire a lasciarli andare.$sample2$,
      '2025-11-12 00:00:00+00'::timestamptz
    ),
    (
      'Elia',
      'albedo',
      'Le lenzuola al vento',
      $sample3$La mattina dopo la pioggia, il cortile odora di pietra pulita. Stendo le lenzuola e le mollette scattano una a una, un piccolo rumore preciso che mette ordine nel pensiero.

La vicina annaffia il basilico in ciabatte. Ci salutiamo senza raccontarci niente. A volte la gentilezza è proprio questo: lasciare all’altro tutto lo spazio di cui ha bisogno.$sample3$,
      '2025-11-16 00:00:00+00'::timestamptz
    ),
    (
      'Ada V.',
      'albedo',
      'Una stanza più chiara',
      $sample4$Ho spostato la scrivania davanti alla finestra. Per anni ho lavorato guardando il muro, convinta che bastasse concentrarsi per non sentire il resto. Stamattina il sole è entrato piano, senza chiedere permesso.

Sul davanzale c’è una pianta che credevo secca. Una foglia nuova, piccola come un’unghia, ha trovato il suo verde. Non è un segno, mi dico. È soltanto una cosa viva che continua.$sample4$,
      '2025-11-09 00:00:00+00'::timestamptz
    ),
    (
      'Luca M.',
      'rubedo',
      'Il primo passo',
      $sample5$Ho mandato la mail alle 8:42, prima che la paura potesse vestirsi da prudenza. Poi ho messo il telefono in tasca e sono uscita a comprare il pane, come se il mondo non avesse appena cambiato direzione.

Il fornaio mi ha chiesto se volevo la pagnotta scura. Ho detto sì. La porto a casa ancora calda, con le mani che sanno di farina e una risposta che forse arriverà, forse no.$sample5$,
      '2025-11-20 00:00:00+00'::timestamptz
    ),
    (
      'Sara',
      'rubedo',
      'La tavola apparecchiata',
      $sample6$Dopo mesi ho invitato tutti a cena. Ho tagliato le verdure troppo grandi e il pane si è bruciato da un lato. Nessuno se n’è accorto, o nessuno ha voluto farlo notare.

A un certo punto abbiamo riso tutti insieme, senza ricordare la battuta che aveva cominciato. Ho guardato le mani sul tavolo, i bicchieri pieni a metà, e ho pensato che ricominciare somiglia più a questo che a una promessa.$sample6$,
      '2025-11-14 00:00:00+00'::timestamptz
    )
) as samples(author_name, phase, title, content, created_at)
where not exists (
  select 1
  from public.writings
  where writings.user_id is null
    and writings.title = samples.title
    and writings.phase = samples.phase
);
