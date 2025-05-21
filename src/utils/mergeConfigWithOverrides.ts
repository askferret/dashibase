import { Page, Attribute, Trigger, AttributeType } from './config'
import type { PageOverride, AttributeOverride } from '../dashibaseConfigOverrides'

/**
 * Merges auto-generated Dashibase config with user overrides.
 *
 * @param {Page[]} pages - Auto-generated config
 * @param {Record<string, PageOverride>} overrides - User overrides
 * @returns {Page[]} Merged config
 *
 * @example
 * import { mergeConfigWithOverrides } from './mergeConfigWithOverrides'
 * import { dashibaseConfigOverrides } from '../dashibaseConfigOverrides'
 * const merged = mergeConfigWithOverrides(pages, dashibaseConfigOverrides)
 */
export function mergeConfigWithOverrides(
  pages: Page[],
  overrides: Record<string, PageOverride>
): Page[] {
  return pages.map(page => {
    const override = overrides[page.page_id] || overrides[page.table_id]
    if (!override) return page
    // Merge page-level overrides
    const mergedPage: Page = {
      ...page,
      ...(override.name ? { name: override.name } : {}),
      // Merge attributes
      attributes: page.attributes.map(attr => {
        const attrOverride = override.attributes?.[attr.id]
        if (!attrOverride) return attr
        // Ensure type is AttributeType, not string
        let mergedType = attr.type
        if (attrOverride.type && typeof attrOverride.type === 'string') {
          // Convert string to AttributeType if possible
          mergedType = AttributeType[attrOverride.type as keyof typeof AttributeType] || attr.type
        }
        return {
          ...attr,
          ...attrOverride,
          type: mergedType,
          // enumOptions only if type is ENUM
          ...(mergedType === AttributeType.Enum && attrOverride.enumOptions ? { enumOptions: attrOverride.enumOptions } : {})
        }
      }),
      // Merge triggers (replace if provided)
      triggers: override.triggers ? override.triggers as Trigger[] : page.triggers
    }
    return mergedPage
  })
} 