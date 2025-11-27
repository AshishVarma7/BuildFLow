import { Card, CardContent } from "@/components/ui/card";
import { FileText, Download, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DocumentsPage() {
  const docs = [
    { name: "Contract Agreement v1.pdf", type: "Contract", date: "2024-01-10", size: "2.4 MB" },
    { name: "Floor Plan - Ground.pdf", type: "Drawing", date: "2024-01-15", size: "5.1 MB" },
    { name: "Electrical Layout.pdf", type: "Drawing", date: "2024-02-01", size: "3.8 MB" },
    { name: "Material Invoice #442.pdf", type: "Invoice", date: "2024-05-12", size: "0.5 MB" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-heading font-bold">Documents</h1>
          <p className="text-muted-foreground">Project files, contracts, and drawings.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Upload size={16} className="mr-2" /> Upload Document
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {docs.map((doc, i) => (
          <Card key={i} className="group hover:shadow-md transition-all cursor-pointer">
            <CardContent className="p-6 flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <FileText size={32} />
              </div>
              <div>
                <h3 className="font-bold text-sm truncate w-48">{doc.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{doc.type} • {doc.size}</p>
                <p className="text-xs text-muted-foreground">{doc.date}</p>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-2">
                <Download size={14} className="mr-2" /> Download
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
