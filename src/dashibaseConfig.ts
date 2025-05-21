import { Page, Attribute, AttributeType, Config, Trigger } from './utils/config'

/**
 * Dashibase configuration for Mindshare KB
 *
 * This config exposes the 'files' table as a page in the dashboard.
 *
 * @see src/utils/config.ts for type definitions and documentation
 *
 * Usage Example:
 *   - This config will show a Files page with editable fields for filename, title, description, etc.
 *   - The trigger demonstrates a custom action button.
 *
 * Error Handling:
 *   - Ensure all attribute IDs match your Supabase column names exactly.
 *   - If a field is missing or misnamed, it will not display or may cause runtime errors.
 *   - For robust debugging, check browser console logs for errors.
 *
 * Performance:
 *   - Only listed attributes are fetched and rendered, minimizing unnecessary data transfer.
 *   - Readonly fields are not editable in the UI.
 *
 * @type {Config}
 */
const DASHIBASE_CONFIG: Config = {
  name: "Mindshare KB",
  supabase_url: "https://weuvkuappfshnajpowck.supabase.co",
  supabase_anon_key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndldXZrdWFwcGZzaG5hanBvd2NrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mjk1MjA0NTksImV4cCI6MjA0NTA5NjQ1OX0.KdUvu5wBkgiZzG9i_3_JqSCRADvYnMzWyt3zXoiTbqo",
  pages: [
    /**
     * Files Page
     * - Maps to the 'files' table in Supabase
     * - Only listed attributes are shown/edited
     */
    {
      name: "File Info",
      page_id: "files-info",
      table_id: "files",
      mode: "list",
      readonly: false,
      user_col: "user_id", // Foreign key to auth.users.id
      enforce_user_col: true,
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
      ] as Attribute[],
      triggers: [
        /**
         * Example trigger: Show the filename in an alert
         * @param items - selected rows
         * @param user - current user
         */
        {
          label: 'Show File Name',
          code: 'alert(items[0].filename)'
        }
      ] as Trigger[]
    },
  ] as Page[],
}

export default DASHIBASE_CONFIG
