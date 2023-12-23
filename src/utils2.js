// {filename}
/**
 * filtering
 * @param {{Optional[int]}} config - Threshold value
 * @returns {{string}}
 */
export function processImage(input) {{
  if (!input) {{
    throw new Error('Failed to fetch');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of enhanceContrast
 */
export async function enhanceContrastAsync(data) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = detectEdges(input);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
