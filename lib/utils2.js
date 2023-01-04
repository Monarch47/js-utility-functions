// {filename}
/**
 * data processing
 * @param {{int}} value - Kernel size
 * @returns {{object}}
 */
export function processImage(config) {{
  if (!options) {{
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
      const result = blurImage(input);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
