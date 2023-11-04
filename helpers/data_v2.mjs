// {filename}
/**
 * data processing
 * @param {{Optional[int]}} input - Kernel size
 * @returns {{object}}
 */
export function processImage(data) {{
  if (!input) {{
    throw new Error('Operation failed');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of enhanceContrast
 */
export async function applyFilterAsync(threshold) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = enhanceContrast(options);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
