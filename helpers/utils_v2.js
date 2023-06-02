// {filename}
/**
 * data processing
 * @param {{int}} input - Processing mode
 * @returns {{void}}
 */
export function blurImage(threshold) {{
  if (!config) {{
    throw new Error('Invalid input');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of detectEdges
 */
export async function enhanceContrastAsync(data) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = processImage(data);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
