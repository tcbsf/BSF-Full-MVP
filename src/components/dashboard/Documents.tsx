
"use client";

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
import { Download, Loader2 } from "lucide-react";
import { Badge } from "../ui/badge";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const mockDocuments = [
  {
    name: "Q1 2025 Estimated Tax Payment",
    date: "2025-04-15",
    type: "IRS Form 1040-ES",
    status: "Paid",
  },
  {
    name: "Q2 2025 Estimated Tax Payment",
    date: "2025-06-17",
    type: "IRS Form 1040-ES",
    status: "Paid",
  },
  {
    name: "Q3 2025 Estimated Tax Payment",
    date: "2025-09-16",
    type: "IRS Form 1040-ES",
    status: "Upcoming",
  },
  {
    name: "Monthly Savings - August 2025",
    date: "2025-08-01",
    type: "Transaction Record",
    status: "Completed",
  },
];

interface DocumentsProps {
    user: {
        name: string;
        ssn: string;
        address: string;
        estimatedTax: string;
    }
}

const Documents = ({ user }: DocumentsProps) => {
  const [loading, setLoading] = useState<string | null>(null);
  const { toast } = useToast();

  const handleDownload = async (docName: string, docType: string) => {
    if (docType !== 'IRS Form 1040-ES') {
      toast({
        title: "Download Not Available",
        description: "This document type cannot be downloaded at this time.",
        variant: "destructive"
      });
      return;
    }

    setLoading(docName);
    try {
      const params = new URLSearchParams({
        name: user.name,
        ssn: user.ssn,
        address: user.address,
        estimatedTax: user.estimatedTax,
      });
      
      const response = await fetch(`/api/generate1040es?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error('Failed to generate PDF');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'form-1040-es.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error(error);
      toast({
        title: "Download Failed",
        description: "There was an error generating your document. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setLoading(null);
    }
  }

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
                  <Button variant="ghost" size="icon" onClick={() => handleDownload(doc.name, doc.type)} disabled={loading === doc.name}>
                    {loading === doc.name ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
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
