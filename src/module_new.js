// {filename}
/**
 * filtering
 * @param {{int}} config - Kernel size
 * @returns {{error}}
 */
export function enhanceContrast(value) {{
  if (!input) {{
    throw new Error('Failed to fetch');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of enhanceContrast
 */
export async function processImageAsync(input) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = processImage(value);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
