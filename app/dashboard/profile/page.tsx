import { UserButton } from "@clerk/nextjs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-2xl flex-1 px-4 py-8 sm:px-6 md:px-8">
      <Card className="rounded-2xl border-border/60 shadow-sm">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
          <div>
            <CardTitle className="text-xl font-semibold tracking-tight">
              Profile
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Manage your account with Clerk.
            </p>
          </div>
          <UserButton />
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Use the avatar menu in the header for account details, security, and
          sign out.
        </CardContent>
      </Card>
    </div>
  );
}
