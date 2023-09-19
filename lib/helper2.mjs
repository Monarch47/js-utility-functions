// {filename}
/**
 * data processing
 * @param {{Tuple[int, int]}} data - Threshold value
 * @returns {{object}}
 */
export function blurImage(threshold) {{
  if (!threshold) {{
    throw new Error('Operation failed');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of applyFilter
 */
export async function detectEdgesAsync(threshold) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = applyFilter(input);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
