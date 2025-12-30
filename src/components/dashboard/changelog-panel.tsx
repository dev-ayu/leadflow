import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { changelogData } from "@/lib/dummy-data";
import { formatDistanceToNow } from "date-fns";
import { History } from "lucide-react";

export function ChangelogPanel() {
  return (
    <Card className="border bg-card/50 backdrop-blur-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5 text-primary" />
            Changelog
        </CardTitle>
        <CardDescription>A chronological audit trail of recent system and user actions.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Timestamp</TableHead>
              <TableHead>Actor</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {changelogData.map((entry, index) => (
              <TableRow key={index}>
                <TableCell className="text-muted-foreground">
                  {formatDistanceToNow(new Date(entry.timestamp), { addSuffix: true })}
                </TableCell>
                <TableCell className="font-mono text-xs">{entry.actor}</TableCell>
                <TableCell>{entry.action}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
