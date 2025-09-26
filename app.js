// CSE310 Presentation App - Sleek and Content-Focused
class CSE310Presentation {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = 21;
        this.slides = [];
        
        this.init();
    }

    init() {
        this.generateAllSlides();
        this.setupEventListeners();
        this.updateUI();
    }

    setupEventListeners() {
        // Navigation buttons
        document.getElementById('prevBtn').addEventListener('click', () => this.previousSlide());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextSlide());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    this.previousSlide();
                    break;
                case 'ArrowRight':
                case 'ArrowDown':
                case ' ':
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToSlide(0);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToSlide(this.totalSlides - 1);
                    break;
            }
        });
    }

    generateAllSlides() {
        const slideArea = document.querySelector('.slide-area');
        const slidesData = this.getAllSlidesData();
        
        // Generate remaining slides (skip existing ones)
        for (let i = 2; i < slidesData.length; i++) {
            const slideElement = this.createSlideElement(slidesData[i], i);
            slideArea.appendChild(slideElement);
        }
    }

    getAllSlidesData() {
        return [
            { id: 0, title: "Title Slide", type: "title" },
            { id: 1, title: "Course Overview", type: "overview" },
            { id: 2, title: "Module 1: Fundamental Definitions", type: "definitions" },
            { id: 3, title: "Algorithm Properties & Requirements", type: "properties" },
            { id: 4, title: "Time & Space Complexity Analysis", type: "complexity" },
            { id: 5, title: "Worked Example: Divide-and-Conquer Maximum", type: "example" },
            { id: 6, title: "Algorithm Design Paradigms", type: "paradigms" },
            { id: 7, title: "Module 2: Asymptotic Notation Fundamentals", type: "asymptotic-intro" },
            { id: 8, title: "Essential Summation Formulas", type: "summations" },
            { id: 9, title: "Complex Loop Analysis Examples", type: "loop-analysis" },
            { id: 10, title: "Function Growth Rate Hierarchy", type: "growth-rates" },
            { id: 11, title: "Master Theorem for Divide-and-Conquer", type: "master-theorem" },
            { id: 12, title: "Module 6: Decision Trees Introduction", type: "decision-trees-intro" },
            { id: 13, title: "Decision Tree Structure and Properties", type: "tree-structure" },
            { id: 14, title: "Complete Decision Tree Example", type: "tree-example" },
            { id: 15, title: "Lower Bound Proof for Sorting", type: "lower-bound" },
            { id: 16, title: "Algorithm Comparison and Analysis", type: "algorithm-comparison" },
            { id: 17, title: "Practice Problem Set 1: Algorithm Analysis", type: "practice-1" },
            { id: 18, title: "Practice Problem Set 2: Asymptotic Analysis", type: "practice-2" },
            { id: 19, title: "Practice Problem Set 3: Decision Trees", type: "practice-3" },
            { id: 20, title: "Summary and Key Takeaways", type: "summary" }
        ];
    }

    createSlideElement(slideData, index) {
        const slide = document.createElement('div');
        slide.className = 'slide';
        slide.id = `slide-${index}`;

        const content = document.createElement('div');
        content.className = 'slide-content';
        content.innerHTML = this.getSlideContent(slideData.type, slideData.title);

        slide.appendChild(content);
        return slide;
    }

    getSlideContent(type, title) {
        switch(type) {
            case 'example':
                return `
                    <h1>Worked Example: Divide-and-Conquer Maximum</h1>
                    <div class="example-section">
                        <h3>Algorithm: FindMax</h3>
                        <div class="code-block">FindMax(A, left, right):
1. if left == right:
     return A[left]
2. mid = ⌊(left + right) / 2⌋
3. maxLeft = FindMax(A, left, mid)
4. maxRight = FindMax(A, mid+1, right)
5. return max(maxLeft, maxRight)</div>
                        
                        <div class="analysis-results">
                            <div class="analysis-item">
                                <strong>Correctness:</strong> Base case returns single element (trivially maximum). 
                                Recursive case returns larger of left and right maxima.
                            </div>
                            <div class="analysis-item">
                                <strong>Recurrence:</strong> T(n) = 2T(n/2) + O(1)
                            </div>
                            <div class="analysis-item">
                                <strong>Solution:</strong> By Master Theorem: a=2, b=2, f(n)=O(1). 
                                Since log₂(2)=1, this is Case 1: T(n) = Θ(n)
                            </div>
                        </div>
                        
                        <h3 style="color: #FF6B35; margin-top: 32px;">Execution Trace: [3, 7, 2, 9]</h3>
                        <div class="trace-steps">
                            <div class="analysis-item">FindMax([3,7,2,9], 0, 3)</div>
                            <div class="analysis-item">  → maxLeft = FindMax([3,7], 0, 1) = 7</div>
                            <div class="analysis-item">  → maxRight = FindMax([2,9], 2, 3) = 9</div>
                            <div class="analysis-item">  → return max(7, 9) = 9</div>
                        </div>
                    </div>
                `;

            case 'paradigms':
                return `
                    <h1>Algorithm Design Paradigms</h1>
                    <div class="definitions-grid">
                        <div class="definition-card">
                            <h3>Divide and Conquer</h3>
                            <div class="definition">Break problem into smaller subproblems, solve recursively, combine solutions</div>
                            <div class="examples">
                                <h4>Examples & Complexity:</h4>
                                <ul>
                                    <li>Merge Sort: T(n) = 2T(n/2) + O(n) = O(n log n)</li>
                                    <li>Binary Search: T(n) = T(n/2) + O(1) = O(log n)</li>
                                    <li>Quick Sort: Average T(n) = 2T(n/2) + O(n) = O(n log n)</li>
                                </ul>
                            </div>
                        </div>
                        <div class="definition-card">
                            <h3>Greedy</h3>
                            <div class="definition">Make locally optimal choice at each step</div>
                            <div class="examples">
                                <h4>Examples:</h4>
                                <ul>
                                    <li>Dijkstra's Algorithm for shortest paths</li>
                                    <li>Prim's Algorithm for minimum spanning tree</li>
                                    <li>Kruskal's Algorithm for MST</li>
                                    <li>Activity Selection Problem</li>
                                </ul>
                            </div>
                        </div>
                        <div class="definition-card">
                            <h3>Dynamic Programming</h3>
                            <div class="definition">Solve overlapping subproblems once and store results</div>
                            <div class="examples">
                                <h4>Examples & Improvement:</h4>
                                <ul>
                                    <li>Fibonacci: O(n) vs naive O(2ⁿ)</li>
                                    <li>Longest Common Subsequence</li>
                                    <li>0-1 Knapsack Problem</li>
                                    <li>Matrix Chain Multiplication</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                `;

            case 'asymptotic-intro':
                return `
                    <h1>Module 2: Asymptotic Notation Fundamentals</h1>
                    <div class="example-section">
                        <p style="font-size: 1.2rem; text-align: center; margin-bottom: 32px;">
                            Asymptotic notation provides a mathematical framework to describe algorithm performance 
                            as input size approaches infinity, focusing on growth rates rather than exact values.
                        </p>
                        
                        <div class="definitions-grid">
                            <div class="definition-card">
                                <h3>Big O (Upper Bound)</h3>
                                <div class="definition">f(n) = O(g(n))</div>
                                <div class="code-block" style="background: rgba(255, 107, 53, 0.1); border-color: #FF6B35; color: #FF6B35;">∃ positive constants c and n₀ such that
f(n) ≤ c·g(n) for all n ≥ n₀</div>
                                <p style="color: #e0e6ed; margin-top: 16px;">
                                    <strong>Meaning:</strong> f grows no faster than g (asymptotically)<br>
                                    <strong>Example:</strong> 3n² + 5n + 7 = O(n²) with c=4, n₀=5
                                </p>
                            </div>
                            
                            <div class="definition-card">
                                <h3>Big Omega (Lower Bound)</h3>
                                <div class="definition">f(n) = Ω(g(n))</div>
                                <div class="code-block" style="background: rgba(0, 128, 255, 0.1); border-color: #0080FF; color: #0080FF;">∃ positive constants c and n₀ such that
f(n) ≥ c·g(n) for all n ≥ n₀</div>
                                <p style="color: #e0e6ed; margin-top: 16px;">
                                    <strong>Meaning:</strong> f grows at least as fast as g (asymptotically)<br>
                                    <strong>Example:</strong> 3n² + 5n + 7 = Ω(n²) with c=3, n₀=1
                                </p>
                            </div>
                            
                            <div class="definition-card">
                                <h3>Big Theta (Tight Bound)</h3>
                                <div class="definition">f(n) = Θ(g(n))</div>
                                <div class="code-block" style="background: rgba(0, 212, 255, 0.1); border-color: #00D4FF; color: #00D4FF;">f(n) = O(g(n)) AND f(n) = Ω(g(n))</div>
                                <p style="color: #e0e6ed; margin-top: 16px;">
                                    <strong>Meaning:</strong> f and g have the same growth rate (asymptotically)<br>
                                    <strong>Example:</strong> 3n² + 5n + 7 = Θ(n²)
                                </p>
                            </div>
                        </div>
                    </div>
                `;

            case 'summations':
                return `
                    <h1>Essential Summation Formulas</h1>
                    <div class="definitions-grid">
                        <div class="definition-card">
                            <h3>∑(i=1 to n) 1 = n</h3>
                            <div class="definition">Sum of n ones equals n</div>
                            <div class="examples">
                                <h4>Application:</h4>
                                <ul>
                                    <li>Counting loop iterations</li>
                                    <li>Complexity: Θ(n)</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="definition-card">
                            <h3>∑(i=1 to n) i = n(n+1)/2</h3>
                            <div class="definition">Arithmetic series: sum of first n natural numbers</div>
                            <div class="examples">
                                <h4>Application:</h4>
                                <ul>
                                    <li>Nested loops: for i=1 to n: for j=1 to i</li>
                                    <li>Complexity: Θ(n²)</li>
                                    <li>Proof: Pair terms (1+n) + (2+(n-1)) + ... = n(n+1)/2</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="definition-card">
                            <h3>∑(i=1 to n) i² = n(n+1)(2n+1)/6</h3>
                            <div class="definition">Sum of squares of first n natural numbers</div>
                            <div class="examples">
                                <h4>Application:</h4>
                                <ul>
                                    <li>Triple nested loops with quadratic inner work</li>
                                    <li>Complexity: Θ(n³)</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="definition-card">
                            <h3>∑(i=0 to n) r^i = (r^(n+1) - 1)/(r - 1)</h3>
                            <div class="definition">Geometric series for r ≠ 1</div>
                            <div class="examples">
                                <h4>Application:</h4>
                                <ul>
                                    <li>Divide-and-conquer recurrences</li>
                                    <li>Complexity: Θ(r^n) if r > 1, Θ(n) if r = 1</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                `;

            case 'loop-analysis':
                return `
                    <h1>Complex Loop Analysis Examples</h1>
                    <div class="complexity-grid">
                        <div class="complexity-section">
                            <h3>Example 1: Dependent Nested Loops</h3>
                            <div class="code-block">for i = 1 to n:
  for j = i to n:
    // O(1) work</div>
                            <div class="analysis-results">
                                <div class="analysis-item">Inner loop runs (n-i+1) times for each i</div>
                                <div class="analysis-item">Summation: ∑(i=1 to n) (n-i+1) = ∑(k=1 to n) k = n(n+1)/2</div>
                                <div class="analysis-item"><strong>Result: Θ(n²)</strong></div>
                            </div>
                        </div>
                        
                        <div class="complexity-section">
                            <h3>Example 2: Triple Nested Dependencies</h3>
                            <div class="code-block">for i = 1 to n:
  for j = 1 to i:
    for k = 1 to j:
      // O(1) work</div>
                            <div class="analysis-results">
                                <div class="analysis-item">Triple nested with dependencies</div>
                                <div class="analysis-item">∑(i=1 to n) ∑(j=1 to i) j = ∑(i=1 to n) i(i+1)/2</div>
                                <div class="analysis-item">= (1/2) ∑(i=1 to n) (i² + i) = (1/2)[n(n+1)(2n+1)/6 + n(n+1)/2]</div>
                                <div class="analysis-item"><strong>Result: Θ(n³)</strong></div>
                            </div>
                        </div>
                        
                        <div class="complexity-section">
                            <h3>Example 3: Geometric Decrease</h3>
                            <div class="code-block">i = n
while i > 1:
  // O(i) work
  i = i/2</div>
                            <div class="analysis-results">
                                <div class="analysis-item">Loop runs log n times, work decreases geometrically</div>
                                <div class="analysis-item">Work: n + n/2 + n/4 + ... + 1 ≤ 2n</div>
                                <div class="analysis-item"><strong>Result: Θ(n)</strong></div>
                            </div>
                        </div>
                    </div>
                `;

            case 'growth-rates':
                return `
                    <h1>Function Growth Rate Hierarchy</h1>
                    <div class="example-section">
                        <h3>Complete Growth Rate Ordering</h3>
                        <div class="code-block" style="text-align: center; font-size: 1.1rem;">Θ(1) < Θ(log log n) < Θ(log n) < Θ(n^(1/3)) < Θ(√n) < Θ(n) < Θ(n log n) < Θ(n²) < Θ(n³) < Θ(2^n) < Θ(n!) < Θ(n^n)</div>
                        
                        <div class="complexity-grid" style="margin-top: 32px;">
                            <div class="complexity-section">
                                <h3>Polynomial vs Logarithmic</h3>
                                <div class="analysis-results">
                                    <div class="analysis-item">log n ≪ √n ≪ n ≪ n log n ≪ n²</div>
                                    <div class="analysis-item">Polynomial terms dominate logarithmic</div>
                                    <div class="analysis-item">Higher powers dominate lower powers</div>
                                </div>
                            </div>
                            
                            <div class="complexity-section">
                                <h3>Exponential vs Polynomial</h3>
                                <div class="analysis-results">
                                    <div class="analysis-item">n^k ≪ c^n ≪ n! for any constants k, c > 1</div>
                                    <div class="analysis-item">Exponential dominates polynomial</div>
                                    <div class="analysis-item">Factorial dominates exponential</div>
                                </div>
                            </div>
                            
                            <div class="complexity-section">
                                <h3>Limit Tests for Comparison</h3>
                                <div class="analysis-results">
                                    <div class="analysis-item">lim(n→∞) f(n)/g(n) = 0 ⟹ f(n) = o(g(n))</div>
                                    <div class="analysis-item">lim(n→∞) f(n)/g(n) = c > 0 ⟹ f(n) = Θ(g(n))</div>
                                    <div class="analysis-item">lim(n→∞) f(n)/g(n) = ∞ ⟹ f(n) = ω(g(n))</div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;

            case 'master-theorem':
                return `
                    <h1>Master Theorem for Divide-and-Conquer</h1>
                    <div class="example-section">
                        <h3>General Form: T(n) = aT(n/b) + f(n)</h3>
                        <p style="color: #e0e6ed; font-size: 1.1rem; margin-bottom: 32px;">where a ≥ 1, b > 1</p>
                        
                        <div class="definitions-grid">
                            <div class="definition-card">
                                <h3>Case 1</h3>
                                <div class="definition">f(n) = O(n^(log_b(a) - ε)) for some ε > 0</div>
                                <div class="examples">
                                    <h4>Result: T(n) = Θ(n^log_b(a))</h4>
                                    <p>Interpretation: Recursive work dominates</p>
                                </div>
                            </div>
                            
                            <div class="definition-card">
                                <h3>Case 2</h3>
                                <div class="definition">f(n) = Θ(n^log_b(a))</div>
                                <div class="examples">
                                    <h4>Result: T(n) = Θ(n^log_b(a) log n)</h4>
                                    <p>Interpretation: Recursive and non-recursive work are balanced</p>
                                </div>
                            </div>
                            
                            <div class="definition-card">
                                <h3>Case 3</h3>
                                <div class="definition">f(n) = Ω(n^(log_b(a) + ε)) and af(n/b) ≤ cf(n)</div>
                                <div class="examples">
                                    <h4>Result: T(n) = Θ(f(n))</h4>
                                    <p>Interpretation: Non-recursive work dominates</p>
                                </div>
                            </div>
                        </div>
                        
                        <h3 style="color: #00D4FF; margin-top: 40px;">Worked Examples</h3>
                        <div class="analysis-results" style="margin-top: 20px;">
                            <div class="analysis-item">
                                <strong>T(n) = 2T(n/2) + O(1):</strong> a=2, b=2, f(n)=O(1), log₂(2)=1<br>
                                Case 1: f(n) = O(1) = O(n⁰) and 0 < 1 → <strong>T(n) = Θ(n)</strong>
                            </div>
                            <div class="analysis-item">
                                <strong>T(n) = 2T(n/2) + O(n):</strong> a=2, b=2, f(n)=O(n), log₂(2)=1<br>
                                Case 2: f(n) = Θ(n¹) → <strong>T(n) = Θ(n log n)</strong>
                            </div>
                        </div>
                    </div>
                `;

            case 'decision-trees-intro':
                return `
                    <h1>Module 6: Decision Trees Introduction</h1>
                    <div class="complexity-grid">
                        <div class="complexity-section">
                            <h3>What is a Decision Tree?</h3>
                            <div class="analysis-results">
                                <div class="analysis-item">Binary tree representing all possible executions of a comparison-based algorithm</div>
                                <div class="analysis-item">Internal nodes: comparisons between elements</div>
                                <div class="analysis-item">Leaves: possible final outcomes/permutations</div>
                                <div class="analysis-item">Path from root to leaf: sequence of comparisons for specific input</div>
                            </div>
                        </div>
                        
                        <div class="complexity-section">
                            <h3>Why Decision Trees Matter</h3>
                            <div class="analysis-results">
                                <div class="analysis-item">Provide framework for analyzing comparison-based algorithms</div>
                                <div class="analysis-item">Enable proving lower bounds on algorithm complexity</div>
                                <div class="analysis-item">Show fundamental limits of comparison-based sorting</div>
                                <div class="analysis-item">Help compare different algorithmic approaches</div>
                            </div>
                        </div>
                        
                        <div class="complexity-section">
                            <h3>Key Properties</h3>
                            <div class="analysis-results">
                                <div class="analysis-item">For n distinct elements, need exactly n! leaves</div>
                                <div class="analysis-item">Tree height determines worst-case comparisons</div>
                                <div class="analysis-item">Average path length determines average-case performance</div>
                                <div class="analysis-item">Binary tree with L leaves has height ≥ ⌈log₂ L⌉</div>
                            </div>
                        </div>
                    </div>
                `;

            case 'practice-3':
                return `
                    <h1>Practice Problem Set 3: Decision Trees</h1>
                    <div class="practice-container">
                        <div class="problem-section">
                            <h3>Problem:</h3>
                            <p><strong>Question 1:</strong> How many leaves does a decision tree for sorting 4 distinct elements have?</p>
                            <p><strong>Question 2:</strong> What is the minimum height of such a tree?</p>
                            <p><strong>Question 3:</strong> If an algorithm uses exactly 5 comparisons in the worst case for 4 elements, is it optimal?</p>
                        </div>
                        <div class="solution-section">
                            <h3>Solutions:</h3>
                            <div class="solution-part">
                                <p><strong>Answer 1:</strong> 24 leaves</p>
                                <p>Each leaf represents one possible permutation of the 4 elements. Number of permutations = 4! = 4 × 3 × 2 × 1 = 24</p>
                            </div>
                            <div class="solution-part">
                                <p><strong>Answer 2:</strong> Minimum height = ⌈log₂(24)⌉ = ⌈4.58⌉ = 5</p>
                                <p>Binary tree with 24 leaves requires at least ⌈log₂(24)⌉ levels</p>
                            </div>
                            <div class="solution-part">
                                <p><strong>Answer 3:</strong> Yes, it is optimal!</p>
                                <p>Since minimum possible height is 5, and this algorithm achieves 5 comparisons in worst case, it meets the theoretical lower bound.</p>
                            </div>
                        </div>
                    </div>
                `;

            case 'summary':
                return `
                    <h1>Summary and Key Takeaways</h1>
                    <div class="definitions-grid">
                        <div class="definition-card">
                            <h3>Module 1: Core Concepts</h3>
                            <div class="examples">
                                <h4>Essential Points:</h4>
                                <ul>
                                    <li>Problem ≠ Instance ≠ Solution ≠ Algorithm</li>
                                    <li>Five algorithm properties: Input, Output, Definiteness, Finiteness, Correctness</li>
                                    <li>Time vs Space complexity analysis</li>
                                    <li>Worst, best, and average case scenarios</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="definition-card">
                            <h3>Module 2: Asymptotic Analysis</h3>
                            <div class="examples">
                                <h4>Essential Points:</h4>
                                <ul>
                                    <li>Big O (upper), Ω (lower), Θ (tight) bounds</li>
                                    <li>Four crucial summation formulas</li>
                                    <li>Loop analysis techniques</li>
                                    <li>Master Theorem for divide-and-conquer</li>
                                    <li>Function growth rate hierarchy</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="definition-card">
                            <h3>Module 6: Decision Trees</h3>
                            <div class="examples">
                                <h4>Essential Points:</h4>
                                <ul>
                                    <li>n! leaves required for n distinct elements</li>
                                    <li>Minimum height ≥ ⌈log₂(n!)⌉</li>
                                    <li>Lower bound: Ω(n log n) comparisons</li>
                                    <li>Applies to all comparison-based sorting</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    
                    <div class="example-section" style="margin-top: 40px;">
                        <h3>Final Exam Success Tips</h3>
                        <div class="analysis-results">
                            <div class="analysis-item">
                                <strong>Practice Problems:</strong> Work through algorithm traces step-by-step
                            </div>
                            <div class="analysis-item">
                                <strong>Memorize Formulas:</strong> Know the four summation formulas by heart
                            </div>
                            <div class="analysis-item">
                                <strong>Master Theorem:</strong> Practice identifying which case applies
                            </div>
                            <div class="analysis-item">
                                <strong>Decision Trees:</strong> Understand the connection between leaves and permutations
                            </div>
                            <div class="analysis-item">
                                <strong>Growth Rates:</strong> Be able to rank functions from slowest to fastest growing
                            </div>
                        </div>
                    </div>
                `;

            default:
                // Generate content for other slides dynamically
                return this.getDefaultSlideContent(type, title);
        }
    }

    getDefaultSlideContent(type, title) {
        // Generate content for remaining slide types
        const contentMap = {
            'tree-structure': this.getTreeStructureContent(),
            'tree-example': this.getTreeExampleContent(),
            'lower-bound': this.getLowerBoundContent(),
            'algorithm-comparison': this.getAlgorithmComparisonContent(),
            'practice-1': this.getPractice1Content()
        };

        return contentMap[type] || `<h1>${title}</h1><div class="example-section"><p>Content for ${title}</p></div>`;
    }

    getTreeStructureContent() {
        return `
            <h1>Decision Tree Structure and Properties</h1>
            <div class="properties-container">
                <div class="property-card">
                    <div class="property-icon">🌳</div>
                    <h3>Internal Nodes</h3>
                    <p>Represent comparisons between elements (e.g., a₁ ≤ a₂?)</p>
                    <div class="details">Each internal node has exactly 2 children (binary decision)</div>
                </div>
                <div class="property-card">
                    <div class="property-icon">🍃</div>
                    <h3>Leaves</h3>
                    <p>Represent possible permutations (final sorted orders)</p>
                    <div class="details">For n elements, exactly n! leaves are required</div>
                </div>
                <div class="property-card">
                    <div class="property-icon">📏</div>
                    <h3>Path Length</h3>
                    <p>Number of comparisons needed for specific input</p>
                    <div class="details">Path from root to leaf determines algorithm execution</div>
                </div>
                <div class="property-card">
                    <div class="property-icon">📊</div>
                    <h3>Tree Height</h3>
                    <p>Worst-case number of comparisons</p>
                    <div class="details">Height ≥ ⌈log₂(n!)⌉ for any comparison-based sort</div>
                </div>
            </div>
        `;
    }

    getTreeExampleContent() {
        return `
            <h1>Complete Decision Tree Example</h1>
            <div class="example-section">
                <h3>Decision Tree for 3 Elements: Insertion Sort</h3>
                <p style="color: #e0e6ed; margin-bottom: 24px;">Input: Three elements a₁, a₂, a₃</p>
                
                <div style="background: rgba(0, 212, 255, 0.1); border: 1px solid rgba(0, 212, 255, 0.2); border-radius: 12px; padding: 24px; font-family: monospace; text-align: center;">
                    <div style="margin-bottom: 16px; font-size: 1.1rem; color: #00D4FF;">a₁ ≤ a₂?</div>
                    <div style="display: flex; justify-content: space-around; margin-bottom: 16px;">
                        <span style="background: rgba(0, 128, 255, 0.2); padding: 8px 12px; border-radius: 8px; color: #0080FF;">a₂ ≤ a₃?</span>
                        <span style="background: rgba(0, 128, 255, 0.2); padding: 8px 12px; border-radius: 8px; color: #0080FF;">a₁ ≤ a₃?</span>
                    </div>
                    <div style="display: flex; justify-content: space-around; margin-bottom: 16px; font-size: 0.9rem;">
                        <span style="background: rgba(255, 107, 53, 0.2); padding: 6px 10px; border-radius: 6px; color: #FF6B35;">a₁,a₂,a₃</span>
                        <span style="background: rgba(0, 128, 255, 0.2); padding: 6px 10px; border-radius: 6px; color: #0080FF;">a₁ ≤ a₃?</span>
                        <span style="background: rgba(0, 128, 255, 0.2); padding: 6px 10px; border-radius: 6px; color: #0080FF;">a₂ ≤ a₃?</span>
                        <span style="background: rgba(255, 107, 53, 0.2); padding: 6px 10px; border-radius: 6px; color: #FF6B35;">a₂,a₁,a₃</span>
                    </div>
                    <div style="display: flex; justify-content: space-around; font-size: 0.9rem;">
                        <span style="background: rgba(255, 107, 53, 0.2); padding: 6px 10px; border-radius: 6px; color: #FF6B35;">a₁,a₃,a₂</span>
                        <span style="background: rgba(255, 107, 53, 0.2); padding: 6px 10px; border-radius: 6px; color: #FF6B35;">a₃,a₁,a₂</span>
                        <span style="background: rgba(255, 107, 53, 0.2); padding: 6px 10px; border-radius: 6px; color: #FF6B35;">a₂,a₃,a₁</span>
                        <span style="background: rgba(255, 107, 53, 0.2); padding: 6px 10px; border-radius: 6px; color: #FF6B35;">a₃,a₂,a₁</span>
                    </div>
                </div>
                
                <div class="analysis-results" style="margin-top: 24px;">
                    <div class="analysis-item"><strong>Height:</strong> 3 (worst case comparisons)</div>
                    <div class="analysis-item"><strong>Leaves:</strong> 6 (3! = 6 permutations)</div>
                    <div class="analysis-item"><strong>Internal Nodes:</strong> 5 (comparison operations)</div>
                    <div class="analysis-item"><strong>Average Comparisons:</strong> (3+2+3+2+3+3)/6 = 2.67</div>
                </div>
            </div>
        `;
    }

    getLowerBoundContent() {
        return `
            <h1>Lower Bound Proof for Sorting</h1>
            <div class="complexity-grid">
                <div class="complexity-section">
                    <h3>Step 1: Setup</h3>
                    <div class="analysis-results">
                        <div class="analysis-item">Any comparison-based sorting algorithm can be represented as a decision tree</div>
                        <div class="analysis-item">Internal nodes represent comparisons</div>
                        <div class="analysis-item">Leaves represent final sorted orders</div>
                        <div class="analysis-item">Each possible permutation must have its own leaf</div>
                    </div>
                </div>
                
                <div class="complexity-section">
                    <h3>Step 2: Count Leaves</h3>
                    <div class="analysis-results">
                        <div class="analysis-item">For n distinct elements, we need exactly n! leaves</div>
                        <div class="analysis-item">Because there are n! possible permutations</div>
                        <div class="analysis-item">Each permutation must be reachable in the decision tree</div>
                    </div>
                </div>
                
                <div class="complexity-section">
                    <h3>Step 3: Tree Height</h3>
                    <div class="analysis-results">
                        <div class="analysis-item">A binary tree with L leaves has height at least ⌈log₂ L⌉</div>
                        <div class="analysis-item">Each level can at most double the number of nodes</div>
                        <div class="analysis-item">To have L leaves, we need at least ⌈log₂ L⌉ levels</div>
                    </div>
                </div>
                
                <div class="complexity-section">
                    <h3>Step 4: Apply Stirling's Approximation</h3>
                    <div class="analysis-results">
                        <div class="analysis-item">Height ≥ ⌈log₂(n!)⌉ ≥ log₂(n!)</div>
                        <div class="analysis-item">Using Stirling: n! ≈ √(2πn)(n/e)ⁿ</div>
                        <div class="analysis-item">log₂(n!) ≈ n log₂ n - n log₂ e + ½ log₂(2πn)</div>
                        <div class="analysis-item">Dominant term is n log₂ n, so height = Ω(n log n)</div>
                    </div>
                </div>
            </div>
            <div class="example-section" style="margin-top: 32px; background: rgba(0, 212, 255, 0.1); border-color: #00D4FF;">
                <h3 style="color: #00D4FF;">Conclusion</h3>
                <p style="font-size: 1.2rem; text-align: center; font-weight: 600;">
                    Any comparison-based sorting algorithm requires Ω(n log n) comparisons in the worst case.
                </p>
            </div>
        `;
    }

    getAlgorithmComparisonContent() {
        return `
            <h1>Algorithm Comparison and Analysis</h1>
            <div style="overflow-x: auto; margin-top: 32px;">
                <table style="width: 100%; border-collapse: collapse; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(0, 212, 255, 0.2); border-radius: 12px; overflow: hidden;">
                    <thead>
                        <tr style="background: linear-gradient(135deg, #00D4FF, #0080FF);">
                            <th style="padding: 16px; color: #1a1a2e; font-weight: 700;">Algorithm</th>
                            <th style="padding: 16px; color: #1a1a2e; font-weight: 700;">Best Case</th>
                            <th style="padding: 16px; color: #1a1a2e; font-weight: 700;">Average Case</th>
                            <th style="padding: 16px; color: #1a1a2e; font-weight: 700;">Worst Case</th>
                            <th style="padding: 16px; color: #1a1a2e; font-weight: 700;">Space</th>
                            <th style="padding: 16px; color: #1a1a2e; font-weight: 700;">Stable?</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid rgba(0, 212, 255, 0.2);">
                            <td style="padding: 16px; color: #FF6B35; font-weight: 600;">Insertion Sort</td>
                            <td style="padding: 16px; color: #e0e6ed;">O(n)</td>
                            <td style="padding: 16px; color: #e0e6ed;">O(n²)</td>
                            <td style="padding: 16px; color: #e0e6ed;">O(n²)</td>
                            <td style="padding: 16px; color: #e0e6ed;">O(1)</td>
                            <td style="padding: 16px; color: #00D4FF;">Yes</td>
                        </tr>
                        <tr style="border-bottom: 1px solid rgba(0, 212, 255, 0.2);">
                            <td style="padding: 16px; color: #FF6B35; font-weight: 600;">Merge Sort</td>
                            <td style="padding: 16px; color: #e0e6ed;">Θ(n log n)</td>
                            <td style="padding: 16px; color: #e0e6ed;">Θ(n log n)</td>
                            <td style="padding: 16px; color: #e0e6ed;">Θ(n log n)</td>
                            <td style="padding: 16px; color: #e0e6ed;">O(n)</td>
                            <td style="padding: 16px; color: #00D4FF;">Yes</td>
                        </tr>
                        <tr style="border-bottom: 1px solid rgba(0, 212, 255, 0.2);">
                            <td style="padding: 16px; color: #FF6B35; font-weight: 600;">Quick Sort</td>
                            <td style="padding: 16px; color: #e0e6ed;">Θ(n log n)</td>
                            <td style="padding: 16px; color: #e0e6ed;">Θ(n log n)</td>
                            <td style="padding: 16px; color: #e0e6ed;">O(n²)</td>
                            <td style="padding: 16px; color: #e0e6ed;">O(log n)</td>
                            <td style="padding: 16px; color: #FF6B35;">No</td>
                        </tr>
                        <tr>
                            <td style="padding: 16px; color: #FF6B35; font-weight: 600;">Heap Sort</td>
                            <td style="padding: 16px; color: #e0e6ed;">Θ(n log n)</td>
                            <td style="padding: 16px; color: #e0e6ed;">Θ(n log n)</td>
                            <td style="padding: 16px; color: #e0e6ed;">Θ(n log n)</td>
                            <td style="padding: 16px; color: #e0e6ed;">O(1)</td>
                            <td style="padding: 16px; color: #FF6B35;">No</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            
            <div class="complexity-grid" style="margin-top: 32px;">
                <div class="complexity-section">
                    <h3>Key Observations</h3>
                    <div class="analysis-results">
                        <div class="analysis-item">All comparison-based sorts are Ω(n log n) in worst case</div>
                        <div class="analysis-item">Merge Sort and Heap Sort achieve optimal Θ(n log n)</div>
                        <div class="analysis-item">Quick Sort has poor worst case but good average performance</div>
                        <div class="analysis-item">Insertion Sort is optimal for small arrays (low overhead)</div>
                    </div>
                </div>
                
                <div class="complexity-section">
                    <h3>Practical Considerations</h3>
                    <div class="analysis-results">
                        <div class="analysis-item">Stability matters for maintaining relative order</div>
                        <div class="analysis-item">Space complexity affects memory usage</div>
                        <div class="analysis-item">Constants and lower-order terms matter in practice</div>
                        <div class="analysis-item">Hybrid approaches often used (e.g., Timsort)</div>
                    </div>
                </div>
            </div>
        `;
    }

    getPractice1Content() {
        return `
            <h1>Practice Problem Set 1: Algorithm Analysis</h1>
            <div class="practice-container">
                <div class="problem-section">
                    <h3>Problem:</h3>
                    <p>Analyze the following recursive algorithm:</p>
                    <div class="code-block">Mystery(A, n):
1. if n ≤ 1: return A[1]
2. mid = ⌊(left + right) / 2⌋
3. maxLeft = Mystery(A[1...⌊n/2⌋], ⌊n/2⌋)
4. maxRight = Mystery(A[⌊n/2⌋+1...n], ⌈n/2⌉)
5. return max(maxLeft, maxRight)</div>
                    <div class="questions">
                        <p><strong>a)</strong> What problem does this algorithm solve?</p>
                        <p><strong>b)</strong> Write the recurrence relation for time complexity</p>
                        <p><strong>c)</strong> Solve the recurrence using Master Theorem</p>
                    </div>
                </div>
                <div class="solution-section">
                    <h3>Solution:</h3>
                    <div class="solution-part">
                        <p><strong>Part A:</strong> This algorithm finds the maximum element in an array using divide-and-conquer approach</p>
                    </div>
                    <div class="solution-part">
                        <p><strong>Part B:</strong> T(n) = 2T(n/2) + O(1)<br>Base case: T(1) = O(1)</p>
                    </div>
                    <div class="solution-part">
                        <p><strong>Part C:</strong> Using Master Theorem: a=2, b=2, f(n)=O(1)<br>
                        log₂(2) = 1, and f(n) = O(n⁰)<br>
                        Since 0 < 1, this is Case 1: T(n) = Θ(n¹) = Θ(n)</p>
                    </div>
                </div>
            </div>
        `;
    }

    // Navigation methods
    nextSlide() {
        if (this.currentSlide < this.totalSlides - 1) {
            this.currentSlide++;
            this.showSlide(this.currentSlide);
        }
    }

    previousSlide() {
        if (this.currentSlide > 0) {
            this.currentSlide--;
            this.showSlide(this.currentSlide);
        }
    }

    goToSlide(slideNumber) {
        if (slideNumber >= 0 && slideNumber < this.totalSlides) {
            this.currentSlide = slideNumber;
            this.showSlide(this.currentSlide);
        }
    }

    showSlide(slideNumber) {
        // Hide all slides
        document.querySelectorAll('.slide').forEach(slide => {
            slide.classList.remove('active');
        });

        // Show current slide with smooth transition
        const currentSlideEl = document.getElementById(`slide-${slideNumber}`);
        if (currentSlideEl) {
            currentSlideEl.classList.add('active');
        }

        this.updateUI();
    }

    updateUI() {
        this.updateSlideCounter();
        this.updateProgress();
        this.updateNavigation();
    }

    updateSlideCounter() {
        const counter = document.querySelector('.slide-counter');
        const currentSlideEl = document.getElementById('currentSlide');
        const totalSlidesEl = document.getElementById('totalSlides');
        
        if (counter) {
            counter.textContent = `${this.currentSlide + 1} / ${this.totalSlides}`;
        }
        if (currentSlideEl) {
            currentSlideEl.textContent = this.currentSlide + 1;
        }
        if (totalSlidesEl) {
            totalSlidesEl.textContent = this.totalSlides;
        }
    }

    updateProgress() {
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) {
            const percentage = ((this.currentSlide + 1) / this.totalSlides) * 100;
            progressFill.style.width = `${percentage}%`;
        }
    }

    updateNavigation() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (prevBtn) {
            prevBtn.disabled = this.currentSlide === 0;
        }
        if (nextBtn) {
            nextBtn.disabled = this.currentSlide === this.totalSlides - 1;
        }
    }
}

// Initialize the presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CSE310Presentation();
});