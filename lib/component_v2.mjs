// {filename}
class DataLoader {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...DataLoader.defaults, ...options }};
    this.cache = [];
  }}
  
  static defaults = {{
    maxRetries: 100,
    debug: false
  }};
  
  update(value) {{
    if (this.options.debug) {{
      console.log(`FeatureDetector.execute:`, options);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default DataLoader;
