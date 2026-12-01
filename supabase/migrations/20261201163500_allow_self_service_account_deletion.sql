create or replace function public.delete_current_user()
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  requesting_user_id uuid := auth.uid();
begin
  if requesting_user_id is null then
    raise exception using
      errcode = '42501',
      message = 'Authentication is required to delete an account';
  end if;

  delete from auth.users
  where id = requesting_user_id;

  if not found then
    raise exception using
      errcode = 'P0002',
      message = 'The authenticated account no longer exists';
  end if;
end;
$function$;

revoke all on function public.delete_current_user() from public, anon;
grant execute on function public.delete_current_user() to authenticated;
