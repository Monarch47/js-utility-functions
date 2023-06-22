// {filename}
/**
 * sorting
 * @param {{Tuple[int, int]}} value - Threshold value
 * @returns {{error}}
 */
export function applyFilter(data) {{
  if (!config) {{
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
      const result = detectEdges(threshold);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
