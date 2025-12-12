# Research: AI/Spec-Driven Docusaurus Book

## I. Docusaurus Plugin Extension Model

**Decision**: We will use a combination of custom components and a custom Docusaurus plugin.
**Rationale**: 
- **Custom Components**: For the "Personalize Chapter" and "Translate to Urdu" buttons, simple React components embedded in the MDX files will be sufficient. These components will call our backend APIs.
- **Custom Plugin**: For more complex features like the full-book translator and managing the subagents, a custom Docusaurus plugin will provide the necessary lifecycle hooks and access to the Docusaurus build process.
**Alternatives considered**:
- **MDX only**: Using only MDX components would limit our ability to interact with the Docusaurus build process and manage global state.
- **Forking Docusaurus**: This would be too complex and difficult to maintain.

## II. Better-Auth Integration

**Decision**: We will use the Better-Auth React library for the frontend and their REST API for the backend.
**Rationale**: Better-Auth provides a simple and secure way to add authentication to our application. Their React library integrates well with our Docusaurus frontend.
**Alternatives considered**:
- **Building our own auth**: This would be time-consuming and error-prone.
- **Other auth providers**: Better-Auth is specifically chosen for its simplicity and ease of integration.

## III. AI Personalization Frameworks

**Decision**: We will build a custom personalization pipeline using Gemini API and a vector database.
**Rationale**: 
- **Custom Pipeline**: This gives us the most flexibility to tailor the personalization to our specific needs.
- **Gemini API**: The Gemini API provides the powerful language models needed for content rewriting.
- **Vector Database**: A vector database (e.g., Pinecone, Weaviate) will be used to store user profile embeddings and chapter content embeddings for efficient similarity search. This will allow us to quickly find relevant content for personalization.
**Alternatives considered**:
- **Off-the-shelf personalization engines**: These are often expensive and may not be flexible enough for our needs.

## IV. Translation System Design

**Decision**: We will use a combination of the Gemini API for translation and a custom mapping for Roman Urdu.
**Rationale**:
- **Gemini API**: The Gemini API provides high-quality translation capabilities.
- **Custom Roman Urdu Mapping**: For Roman Urdu, we will create a custom mapping of Urdu characters to their Roman equivalents to ensure accuracy and readability. This mapping will be applied after the initial translation from English to Urdu.
**Alternatives considered**:
- **Other translation APIs**: Gemini API is chosen for its integration with the rest of our AI ecosystem.
- **Relying solely on AI for Roman Urdu**: This may not produce the most natural-sounding and readable translation.

## V. Gemini Subagents and Agent Skills

**Decision**: We will create the following subagents and skills:
- **Writing Agent**: Skill for generating book content from an outline.
- **Editing Agent**: Skill for proofreading and improving content.
- **Translation Agent**: Skill for translating content to Urdu and applying the Roman Urdu mapping.
- **Personalization Agent**: Skill for rewriting content based on a user's profile.
- **Docusaurus Content Agent**: Skill for formatting content for Docusaurus, including MDX syntax.
**Rationale**: This modular approach allows us to reuse AI capabilities across different parts of the system and makes the system easier to maintain and extend.
**Alternatives considered**:
- **A single monolithic AI model**: This would be less flexible and harder to manage.
