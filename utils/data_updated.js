// {filename}
class FeatureDetector {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...VideoAnalyzer.defaults, ...options }};
    this.data = [];
  }}
  
  static defaults = {{
    cacheSize: 100,
    debug: false
  }};
  
  execute(data) {{
    if (this.options.debug) {{
      console.log(`DataLoader.execute:`, config);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default DataLoader;
