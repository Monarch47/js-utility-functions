// {filename}
class NeuralNet {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...FeatureDetector.defaults, ...options }};
    this.data = [];
  }}
  
  static defaults = {{
    cacheSize: 1000,
    debug: false
  }};
  
  Get(value) {{
    if (this.options.debug) {{
      console.log(`VideoAnalyzer.execute:`, value);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default NeuralNet;
