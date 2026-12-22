import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, Search, FolderOpen } from "lucide-react";
import { useState, useMemo } from "react";
import type { KnowledgeBaseResource } from "@shared/schema";

const TAG_OPTIONS = [
  { value: "guias", label: "Guías de Estudio" },
  { value: "general", label: "General" },
  { value: "propiedad", label: "Propiedad" },
  { value: "responsabilidad", label: "Responsabilidad" },
  { value: "auto", label: "Auto" },
  { value: "regulaciones", label: "Regulaciones FL" },
  { value: "etica", label: "Ética" },
  { value: "examenes", label: "Exámenes de práctica" },
  { value: "otros", label: "Otros" },
];

const FILE_TYPE_ICONS: Record<string, string> = {
  "application/pdf": "PDF",
  "application/msword": "DOC",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "DOCX",
  "application/vnd.ms-excel": "XLS",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "XLSX",
  "application/vnd.ms-powerpoint": "PPT",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": "PPTX",
  "image/png": "PNG",
  "image/jpeg": "JPG",
  "text/plain": "TXT",
};

function getFileLabel(contentType: string) {
  return FILE_TYPE_ICONS[contentType] || contentType.split("/").pop()?.toUpperCase() || "FILE";
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getTagLabel(tag: string | null) {
  if (!tag) return null;
  return TAG_OPTIONS.find((t) => t.value === tag)?.label || tag;
}

export default function DocumentacionPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTag, setFilterTag] = useState<string>("all");

  const { data: resources, isLoading } = useQuery<KnowledgeBaseResource[]>({
    queryKey: ["/api/knowledge-base"],
  });

  const filteredResources = useMemo(() => {
    if (!resources) return [];
    let filtered = resources;
    if (filterTag !== "all") {
      filtered = filtered.filter((r) => r.categoryTag === filterTag);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.fileName.toLowerCase().includes(q)
      );
    }
    return filtered;
  }, [resources, filterTag, searchQuery]);

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-8">
          <h1 className="text-4xl font-semibold tracking-[-0.04em]" data-testid="text-docs-title">Guías</h1>
          <p className="mt-3 max-w-lg text-sm text-muted-foreground sm:text-base" data-testid="text-docs-subtitle">
            Consulta y descarga materiales de estudio para preparar tu examen 2-14.
          </p>
        </div>

        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar documentos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="input-search-docs"
            />
          </div>
          <Select value={filterTag} onValueChange={setFilterTag}>
            <SelectTrigger className="w-44" data-testid="select-filter-docs-tag">
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" data-testid="option-docs-filter-all">Todas las categorías</SelectItem>
              {TAG_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value} data-testid={`option-docs-filter-${opt.value}`}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-5"><Skeleton className="h-16 w-full" /></Card>
            ))}
          </div>
        ) : filteredResources.length === 0 ? (
          <Card className="p-10 text-center">
            <FolderOpen className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground text-sm" data-testid="text-docs-empty">
              {resources?.length === 0
                ? "Aún no hay documentos disponibles."
                : "No se encontraron documentos con ese filtro."}
            </p>
          </Card>
        ) : (
          <div className="space-y-2.5">
            {filteredResources.map((resource) => (
              <Card key={resource.id} className="p-4" data-testid={`card-doc-resource-${resource.id}`}>
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl border">
                    <span className="font-mono text-[10px] font-medium tracking-tight">{getFileLabel(resource.fileType)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-medium text-sm" data-testid={`text-doc-title-${resource.id}`}>{resource.title}</h3>
                      {resource.categoryTag && (
                        <Badge variant="secondary" className="text-xs" data-testid={`badge-doc-tag-${resource.id}`}>
                          {getTagLabel(resource.categoryTag)}
                        </Badge>
                      )}
                    </div>
                    {resource.description && (
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed" data-testid={`text-doc-desc-${resource.id}`}>
                        {resource.description}
                      </p>
                    )}
                    <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground flex-wrap">
                      <span>{resource.fileName}</span>
                      <span>{formatFileSize(resource.fileSize)}</span>
                      {resource.uploadedAt && (
                        <span>{new Date(resource.uploadedAt).toLocaleDateString("es-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center flex-shrink-0">
                    <a href={resource.objectPath} target="_blank" rel="noopener noreferrer" download={resource.fileName}>
                      <Button variant="ghost" size="icon" data-testid={`button-download-doc-${resource.id}`}>
                        <Download className="w-4 h-4" />
                      </Button>
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
