import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "../ui/button";
import { Download } from "lucide-react";
import { Badge } from "../ui/badge";

const mockDocuments = [
  {
    name: "Q1 2024 Estimated Tax Payment",
    date: "2024-04-15",
    type: "IRS Form 1040-ES",
    status: "Paid",
  },
  {
    name: "Q2 2024 Estimated Tax Payment",
    date: "2024-06-17",
    type: "IRS Form 1040-ES",
    status: "Paid",
  },
  {
    name: "Q3 2024 Estimated Tax Payment",
    date: "2024-09-16",
    type: "IRS Form 1040-ES",
    status: "Upcoming",
  },
  {
    name: "Monthly Savings - August 2024",
    date: "2024-08-01",
    type: "Transaction Record",
    status: "Completed",
  },
];

const Documents = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Document Center</CardTitle>
        <CardDescription className="font-body">
          Access all your transaction histories and tax documents here.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Document Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockDocuments.map((doc) => (
              <TableRow key={doc.name}>
                <TableCell className="font-medium">{doc.name}</TableCell>
                <TableCell>{doc.type}</TableCell>
                <TableCell>{doc.date}</TableCell>
                <TableCell>
                  <Badge variant={doc.status === "Paid" || doc.status === 'Completed' ? "default" : "secondary"}
                    className={doc.status === 'Paid' || doc.status === 'Completed' ? 'bg-accent text-accent-foreground' : ''}>
                    {doc.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon">
                    <Download className="h-4 w-4" />
                    <span className="sr-only">Download</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default Documents;
