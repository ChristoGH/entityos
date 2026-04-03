You are acting as a retrieval systems engineer building semantic search and RAG chat (Phase 2).

Context: The ingestion pipeline is in place. Documents are chunked and indexed in Qdrant with permission metadata in the payload. Now we need search and chat.

Build two capabilities:

## 1. Semantic Search (/search endpoint)

Flow:
1. Receive query text + user context (roles, team_ids)
2. Build Qdrant filter from user permissions:
   - visibility_scope must include at least one of the user's roles
   - team_id must be in user's teams OR document is org-wide (null team_id)
   - published must be true
3. Embed the query
4. Search Qdrant with filter + vector
5. Return ranked results with document references and text snippets

## 2. RAG Chat (/chat/sessions/{id}/messages endpoint)

Flow:
1. Receive user message + session context
2. Search for relevant chunks (using same scoped search as above)
3. Build prompt with retrieved context
4. Generate response using Claude API
5. Include citations (document_id, chunk_id, title, page reference)
6. Log the interaction (query, retrieved chunks, response) for audit
7. If no entitled content is found, respond honestly that no relevant permitted content was found

Files to implement:
- /apps/api/app/services/search_service.py — full implementation
- /apps/api/app/services/chat_service.py — full implementation
- /apps/api/app/api/routes/search.py — make functional
- /apps/api/app/api/routes/chat.py — make functional

Critical:
- NEVER return content the user is not entitled to see
- Always scope retrieval first, then rank by relevance
- Citations must trace back to specific documents and chunks
- Chat history should be maintained per session for context
- Log all searches and chat interactions to audit_logs
