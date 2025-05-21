/*
This file contains documentation on the configuration for your Dashibase dashboard.
You should update ~/src/dashibaseConfig.ts to specify your config.
*/

/*
A Page corresponds to a page in the dashboard

Each Page is mapped to a Supabase table, which needs to fulfill 2 conditions
1. The table must contain a column that is a foreign key to the `id` column in the auth.users table, which defaults to
   'user' if unspecified - see `Page.user_col` below
2. [Deprecating Page.id_col] The table must have an ID column, which defaults to 'id' if unspecified - see `Page.id_col` below

We currently support 3 display modes
- 'single' shows a single page, meant of tables where each user can have a maximum of 1 row
- 'list' shows the user's data in a tabular format
- 'card' is similar to 'list' but represents each row as a card instead
*/
export interface Page {
  name: string; // Name of the page that will be seen by the user (required)
  page_id: string; // View ID, used for the URL (required)
  table_id: string; // Name of the Supabase table (required)
  mode: string; // One of ['single', 'list', 'card'] (required)
  readonly: boolean; // Whether this page is read-only
  user_col: string; // Name of column that refers to the user ID and is a foreign key to auth.users - defaults to 'user'
  enforce_user_col: boolean; // Whether this page enforces having a user_col foreign key in the corresponding Supabase table
  attributes: Array<Attribute>; // Which columns/attributes to show to the user
  triggers: Array<Trigger>;
}

/*
An Attribute corresponds to a column/attribute in a Supabase table
*/
export interface Attribute {
  id: string; // Column ID (required)
  label: string; // Label that will be seen by the user (required)
  required: boolean;  // Whether the attribute is required
  readonly: boolean; // Whether the attribute is read-only
  hidden: boolean; // Whether the attribute is hidden when displayed in table or cards
  type: AttributeType; // Type of attribute that determines UI of input (required)
  enumOptions?: string[]; // If attribute type is enum, this lists the options
}

export enum AttributeType {
  Text = "TEXT",
  LongText = "LONGTEXT",
  Date = "DATE",
  Bool = "BOOL",
  Enum = "ENUM",
  Join = "JOIN",
}

/*
A Trigger is a function that is triggered by a button click and accepts selected items as parameters
*/
export interface Trigger {
  label: string; // Trigger label shown on the button
  // Code that triggers when button is clicked, accepts the following arguments:
  // items - array of selected items or array of single item
  // user - user object obtained from supabase.auth.user()
  code: string;
  call?: Function; // Do not set - automatically initialized based on Trigger.code 
}

/*
Config - Dashibase Config
*/

export interface Config {
  name: string; // Name of your app or dashboard (required) - shown in title of the webpage via `components/branding/AppLogo.vue`
  supabase_url: string; // Supabase credentials (required) - see https://app.supabase.io/project/YOUR_PROJECT_ID/settings/api
  supabase_anon_key: string; // Supabase credentials (required) - see https://app.supabase.io/project/YOUR_PROJECT_ID/settings/api
  pages: Array<Page>; // Array of Views
}

/*
============================
Dashibase Config Usage Examples for Your Supabase Tables
============================

Below are example Page configs for your tables. Copy these into your dashibaseConfig.ts and adjust as needed.

// Example: Files Table
{
  name: "Files",
  page_id: "files",
  table_id: "files",
  mode: "list",
  readonly: false, // Set true if you want read-only
  user_col: "user_id", // Foreign key to auth.users.id
  enforce_user_col: true, // Enforce user ownership
  attributes: [
    { id: "filename", label: "Filename", required: true, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "title", label: "Title", required: false, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "description", label: "Description", required: false, readonly: false, hidden: false, type: AttributeType.LongText },
    { id: "author", label: "Author", required: false, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "file_type", label: "File Type", required: true, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "mime_type", label: "MIME Type", required: true, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "size_bytes", label: "Size (bytes)", required: true, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "created_at", label: "Created At", required: false, readonly: true, hidden: false, type: AttributeType.Date },
    { id: "updated_at", label: "Updated At", required: false, readonly: true, hidden: false, type: AttributeType.Date },
    // Add more fields as needed
  ],
  triggers: [
    { label: "Show File Name", code: "alert(items[0].filename)" }
  ]
},

// Example: File Chunks Table
{
  name: "File Chunks",
  page_id: "file_chunks",
  table_id: "file_chunks",
  mode: "list",
  readonly: false,
  user_col: "file_id", // Join to files table, which has user_id
  enforce_user_col: false, // Set true if you want to restrict by user
  attributes: [
    { id: "file_id", label: "File ID", required: true, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "chunk_index", label: "Chunk Index", required: true, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "chunk_text", label: "Chunk Text", required: true, readonly: false, hidden: false, type: AttributeType.LongText },
    { id: "created_at", label: "Created At", required: false, readonly: true, hidden: false, type: AttributeType.Date },
    // Add more fields as needed
  ],
  triggers: []
},

// Example: AI Metadata Table
{
  name: "AI Metadata",
  page_id: "ai_metadata",
  table_id: "ai_metadata",
  mode: "list",
  readonly: false,
  user_col: "file_id", // Join to files table, which has user_id
  enforce_user_col: false,
  attributes: [
    { id: "file_id", label: "File ID", required: true, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "summary", label: "Summary", required: false, readonly: false, hidden: false, type: AttributeType.LongText },
    { id: "extracted_topics", label: "Extracted Topics", required: false, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "suggested_tags", label: "Suggested Tags", required: false, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "confidence_score", label: "Confidence Score", required: false, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "created_at", label: "Created At", required: false, readonly: true, hidden: false, type: AttributeType.Date },
    // Add more fields as needed
  ],
  triggers: []
},

// Example: Datasets Table
{
  name: "Datasets",
  page_id: "datasets",
  table_id: "datasets",
  mode: "list",
  readonly: false,
  user_col: "user_id",
  enforce_user_col: true,
  attributes: [
    { id: "name", label: "Name", required: true, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "description", label: "Description", required: false, readonly: false, hidden: false, type: AttributeType.LongText },
    { id: "created_at", label: "Created At", required: false, readonly: true, hidden: false, type: AttributeType.Date },
    { id: "updated_at", label: "Updated At", required: false, readonly: true, hidden: false, type: AttributeType.Date },
  ],
  triggers: []
},

// Example: Embeddings Table
{
  name: "Embeddings",
  page_id: "embeddings",
  table_id: "embeddings",
  mode: "list",
  readonly: false,
  user_col: "file_id", // Join to files table, which has user_id
  enforce_user_col: false,
  attributes: [
    { id: "file_id", label: "File ID", required: true, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "embedding", label: "Embedding", required: false, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "chunk_text", label: "Chunk Text", required: false, readonly: false, hidden: false, type: AttributeType.LongText },
    { id: "chunk_index", label: "Chunk Index", required: false, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "created_at", label: "Created At", required: false, readonly: true, hidden: false, type: AttributeType.Date },
  ],
  triggers: []
},

// Example: File Datasets Table
{
  name: "File Datasets",
  page_id: "file_datasets",
  table_id: "file_datasets",
  mode: "list",
  readonly: false,
  user_col: "file_id", // Join to files table, which has user_id
  enforce_user_col: false,
  attributes: [
    { id: "file_id", label: "File ID", required: true, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "dataset_id", label: "Dataset ID", required: true, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "created_at", label: "Created At", required: false, readonly: true, hidden: false, type: AttributeType.Date },
  ],
  triggers: []
},

// Example: Summaries Table
{
  name: "Summaries",
  page_id: "summaries",
  table_id: "summaries",
  mode: "list",
  readonly: false,
  user_col: "file_id", // Join to files table, which has user_id
  enforce_user_col: false,
  attributes: [
    { id: "file_id", label: "File ID", required: true, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "chapter", label: "Chapter", required: true, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "title", label: "Title", required: false, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "summary", label: "Summary", required: true, readonly: false, hidden: false, type: AttributeType.LongText },
    { id: "created_at", label: "Created At", required: false, readonly: true, hidden: false, type: AttributeType.Date },
    { id: "format", label: "Format", required: false, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "storage_path", label: "Storage Path", required: false, readonly: false, hidden: false, type: AttributeType.Text },
  ],
  triggers: []
},

// Example: n8n Chat Table
{
  name: "n8n Chat",
  page_id: "n8n_chat",
  table_id: "n8n_chat",
  mode: "list",
  readonly: false,
  user_col: "id", // No user_id, so use id or adjust as needed
  enforce_user_col: false,
  attributes: [
    { id: "name", label: "Name", required: false, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "storage_id", label: "Storage ID", required: false, readonly: false, hidden: false, type: AttributeType.Text },
    { id: "created_at", label: "Created At", required: false, readonly: true, hidden: false, type: AttributeType.Date },
  ],
  triggers: []
},

// Note: Adjust user_col and enforce_user_col as needed for your access control model.
*/
