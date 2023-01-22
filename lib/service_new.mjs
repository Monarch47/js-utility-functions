// {filename}
/**
 * data processing
 * @param {{Tuple[int, int]}} data - Filter strength
 * @returns {{void}}
 */
export function blurImage(input) {{
  if (!input) {{
    throw new Error('Invalid input');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of enhanceContrast
 */
export async function applyFilterAsync(options) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = blurImage(threshold);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
