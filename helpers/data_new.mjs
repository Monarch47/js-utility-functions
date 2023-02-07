// {filename}
/**
 * filtering
 * @param {{Optional[int]}} input - Filter strength
 * @returns {{array}}
 */
export function applyFilter(options) {{
  if (!input) {{
    throw new Error('Operation failed');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of detectEdges
 */
export async function detectEdgesAsync(threshold) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = processImage(data);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
