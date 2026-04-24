import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl flex-1 px-4 py-8 sm:px-6 md:px-8">
      <Card className="rounded-2xl border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl font-semibold tracking-tight">
            Settings
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Preferences and workspace controls will live here in a future
            release.
          </p>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          MVP placeholder — nothing to configure yet.
        </CardContent>
      </Card>
    </div>
  );
}
