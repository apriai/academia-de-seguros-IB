import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Download, Upload, Trash2, Search, FolderOpen } from "lucide-react";
import { useState, useMemo } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useUpload } from "@/hooks/use-upload";
import type { KnowledgeBaseResource } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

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

export default function KnowledgeBasePage() {
  const [showUpload, setShowUpload] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTag, setFilterTag] = useState<string>("all");
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadDescription, setUploadDescription] = useState("");
  const [uploadTag, setUploadTag] = useState<string>("general");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();

  const { data: resources, isLoading } = useQuery<KnowledgeBaseResource[]>({
    queryKey: ["/api/knowledge-base"],
  });

  const { uploadFile, isUploading } = useUpload({
    onError: (error) => {
      toast({ title: "Error al subir archivo", description: error.message, variant: "destructive" });
    },
  });

  const createResource = useMutation({
    mutationFn: (data: {
      title: string;
      description: string;
      fileName: string;
      fileType: string;
      fileSize: number;
      objectPath: string;
      categoryTag: string;
    }) => apiRequest("POST", "/api/knowledge-base", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/knowledge-base"] });
      setShowUpload(false);
      setUploadTitle("");
      setUploadDescription("");
      setUploadTag("general");
      setSelectedFile(null);
      toast({ title: "Recurso agregado exitosamente" });
    },
  });

  const deleteResource = useMutation({
    mutationFn: (id: number) => apiRequest("DELETE", `/api/knowledge-base/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/knowledge-base"] });
      toast({ title: "Recurso eliminado" });
    },
  });

  const handleUploadSubmit = async () => {
    if (!selectedFile || !uploadTitle.trim()) return;
    const result = await uploadFile(selectedFile);
    if (result) {
      createResource.mutate({
        title: uploadTitle.trim(),
        description: uploadDescription.trim(),
        fileName: selectedFile.name,
        fileType: selectedFile.type || "application/octet-stream",
        fileSize: selectedFile.size,
        objectPath: result.objectPath,
        categoryTag: uploadTag,
      });
    }
  };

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
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl font-semibold tracking-[-0.04em]" data-testid="text-kb-title">Base de conocimiento</h1>
            <p className="mt-3 max-w-lg text-sm text-muted-foreground sm:text-base" data-testid="text-kb-subtitle">
              Administra y descarga materiales de estudio para el examen 2-14.
            </p>
          </div>
          <Button onClick={() => setShowUpload(!showUpload)} data-testid="button-toggle-upload">
            <Upload className="w-4 h-4 mr-2" />
            Subir recurso
          </Button>
        </div>

        {showUpload && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
            <Card className="p-5 mb-6">
              <h2 className="font-medium text-sm mb-4">Nuevo recurso</h2>
              <div className="space-y-3">
                <Input
                  placeholder="Título del recurso"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  data-testid="input-upload-title"
                />
                <Textarea
                  placeholder="Descripción breve del contenido"
                  value={uploadDescription}
                  onChange={(e) => setUploadDescription(e.target.value)}
                  className="resize-none"
                  rows={2}
                  data-testid="input-upload-description"
                />
                <div className="flex items-center gap-3 flex-wrap">
                  <Select value={uploadTag} onValueChange={setUploadTag}>
                    <SelectTrigger className="w-48" data-testid="select-upload-tag">
                      <SelectValue placeholder="Categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      {TAG_OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value} data-testid={`option-tag-${opt.value}`}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <label className="flex-1 min-w-0">
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                      data-testid="input-file-upload"
                    />
                    <div className="flex items-center gap-2 cursor-pointer rounded-md border px-3 py-2 text-sm text-muted-foreground hover-elevate">
                      <FileText className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{selectedFile?.name || "Seleccionar archivo..."}</span>
                    </div>
                  </label>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setShowUpload(false);
                      setSelectedFile(null);
                      setUploadTitle("");
                      setUploadDescription("");
                    }}
                    data-testid="button-cancel-upload"
                  >
                    Cancelar
                  </Button>
                  <Button
                    size="sm"
                    disabled={!selectedFile || !uploadTitle.trim() || isUploading || createResource.isPending}
                    onClick={handleUploadSubmit}
                    data-testid="button-submit-upload"
                  >
                    {isUploading ? "Subiendo..." : createResource.isPending ? "Guardando..." : "Subir"}
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar recursos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="input-search-kb"
            />
          </div>
          <Select value={filterTag} onValueChange={setFilterTag}>
            <SelectTrigger className="w-44" data-testid="select-filter-tag">
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" data-testid="option-filter-all">Todas las categorías</SelectItem>
              {TAG_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value} data-testid={`option-filter-${opt.value}`}>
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
            <p className="text-muted-foreground text-sm" data-testid="text-kb-empty">
              {resources?.length === 0
                ? "Aún no hay recursos disponibles. Sube el primero."
                : "No se encontraron recursos con ese filtro."}
            </p>
          </Card>
        ) : (
          <div className="space-y-2.5">
            {filteredResources.map((resource) => (
              <Card key={resource.id} className="p-4" data-testid={`card-kb-resource-${resource.id}`}>
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl border">
                    <span className="font-mono text-[10px] font-medium tracking-tight">{getFileLabel(resource.fileType)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-medium text-sm" data-testid={`text-kb-title-${resource.id}`}>{resource.title}</h3>
                      {resource.categoryTag && (
                        <Badge variant="secondary" className="text-xs" data-testid={`badge-kb-tag-${resource.id}`}>
                          {getTagLabel(resource.categoryTag)}
                        </Badge>
                      )}
                    </div>
                    {resource.description && (
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed" data-testid={`text-kb-desc-${resource.id}`}>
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
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <a href={resource.objectPath} target="_blank" rel="noopener noreferrer" download={resource.fileName}>
                      <Button variant="ghost" size="icon" data-testid={`button-download-${resource.id}`}>
                        <Download className="w-4 h-4" />
                      </Button>
                    </a>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteResource.mutate(resource.id)}
                      data-testid={`button-delete-${resource.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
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
