/**
 * Placeholder até a F1. Será sobrescrito por `npm run db:types`
 * (supabase gen types) depois que o schema do Lovable for carregado.
 */
export type Database = {
  public: {
    Tables: Record<string, never>;
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
