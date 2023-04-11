// {filename}
/**
 * state management
 * @param {{Optional[int]}} threshold - Kernel size
 * @returns {{void}}
 */
export function applyFilter(data) {{
  if (!threshold) {{
    throw new Error('Invalid input');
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
      const result = processImage(threshold);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
