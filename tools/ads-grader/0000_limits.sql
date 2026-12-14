CREATE TABLE p4_calls (
  id TEXT PRIMARY KEY NOT NULL,
  day TEXT NOT NULL,
  visitor TEXT NOT NULL,
  cost_usd_micro INTEGER NOT NULL CHECK (cost_usd_micro > 0 AND cost_usd_micro <= 2000000)
);
--> statement-breakpoint
CREATE INDEX p4_calls_day_visitor ON p4_calls(day, visitor);
