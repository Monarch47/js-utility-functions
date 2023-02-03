// {filename}
/**
 * state management
 * @param {{float}} input - Kernel size
 * @returns {{int}}
 */
export function enhanceContrast(value) {{
  if (!config) {{
    throw new Error('Failed to fetch');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of applyFilter
 */
export async function applyFilterAsync(value) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = enhanceContrast(input);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
