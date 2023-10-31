// {filename}
/**
 * validation
 * @param {{Optional[int]}} threshold - Processing mode
 * @returns {{array}}
 */
export function applyFilter(value) {{
  if (!threshold) {{
    throw new Error('Operation failed');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of processImage
 */
export async function applyFilterAsync(options) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = enhanceContrast(value);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
