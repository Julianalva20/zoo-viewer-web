# Database and authentication

Person 1: Yassine Ouzzi (000987422)

## Tables

| Table | Columns | Notes |
|---|---|---|
| `animals` | `id`, `name`, `category`, `habitat`, `diet`, `conservation_status`, `image`, `description`, `created_at` | `name` is unique. `category` must be Mammals, Birds or Reptiles. |
| `favorites` | `user_id`, `animal_id`, `created_at` | Links a user to an animal. The primary key is both ids, so nobody can save the same animal twice. |
| `admins` | `user_id` | The people with the administrator role. |

Supabase Auth keeps the accounts in `auth.users`. Deleting a user or an animal also deletes the linked favorites.

Habitat is a text column on `animals`, not a separate table as in Phase 1, to keep the database simple.

## Who can do what (RLS)

| | Visitor | User | Admin |
|---|---|---|---|
| Read animals | Yes | Yes | Yes |
| Add, edit, delete animals | No | No | Yes |
| Read, add, remove own favorites | No | Yes | Yes |
| See another user's favorites | No | No | No |

## Setup

1. Supabase > Authentication > Sign In / Providers > Email: turn Confirm email off.
2. Run `supabase-setup.sql`, then `supabase-admin.sql`, once each.
3. Copy `.env.example` to `.env.local` and fill in the two values.
4. To make an admin: `insert into admins (user_id) values ('user-id');`

## For the frontend

Read the login anywhere in a client component:

```tsx
const { session, isAdmin, loading } = useContext(AuthContext);
```

Wrap private pages in `<ProtectedPage>` or `<ProtectedPage adminOnly>`. `/favorites` and `/admin` are already protected and ready for their content.

## For the API

Use `supabase` for public GET routes. For everything else, the browser sends the token:

```ts
headers: { Authorization: "Bearer " + session.access_token }
```

The route returns 401 if the header is missing, then asks the database as that user:

```ts
await supabaseAs(authHeader).from("animals").insert(animal).select().single();
```

When a regular user tries to update or delete an animal, the database changes 0 rows and gives no error. Treat 0 rows as a refusal (404). A refused insert gives error code `42501` (403).
