You are acting as an AI platform engineer building the document ingestion pipeline (Phase 2).

Context: The Phase 1 backend already handles document upload, classification, and storage.
Now we need to add: text extraction → chunking → embedding → Qdrant indexing.

This pipeline should:
1. Extract text from uploaded documents (PDF, DOCX, XLSX, PPTX, TXT)
2. Chunk text into semantically meaningful segments (aim for ~500 tokens per chunk)
3. Generate embeddings for each chunk
4. Push vectors into Qdrant with rich payload metadata
5. Track pipeline status per document in the database

Files to modify/create:
- /apps/api/app/services/embedding_service.py — implement embedding calls
- /apps/api/app/services/qdrant_service.py — implement Qdrant operations
- /apps/api/app/api/routes/ingestion.py — make endpoints functional
- /apps/api/app/workers/ — create ingestion worker if using async processing

Qdrant payload per chunk must include:
- document_id, chunk_id, chunk_index
- team_id, classification, visibility_scope (for permission filtering)
- title, version, published status
- created_at

Critical requirements:
- Permission metadata MUST be attached to every chunk — this enables scoped retrieval
- Idempotent: re-running ingestion for a document should delete old chunks first
- Status tracking: update document status through each stage
- Error handling: individual chunk failures should not kill the whole pipeline
- Support document deletion (remove all associated vectors)
- Support re-indexing when document metadata changes (e.g. visibility scope update)

Use the existing service interfaces in /apps/api/app/services/__init__.py as your starting point.
Create proper data contracts between stages.
