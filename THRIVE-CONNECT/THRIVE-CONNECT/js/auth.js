
const AuthModule = (() => {
  const USER_KEY = "tc_registered_users";
  const SESSION_KEY = "tc_current_user";

  const facilitator = {
    id: "FAC-001",
    name: "Jordan Lee",
    email: "facilitator@thrive.demo",
    password: "Thrive@123",
    role: "facilitator",
    status: "Active"
  };

  const readUsers = () => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || "[]");
    } catch {
      return [];
    }
  };

  const saveUsers = users =>
    localStorage.setItem(USER_KEY, JSON.stringify(users));

  const getSession = () => {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
    } catch {
      return null;
    }
  };

  function setSession(user) {
    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      expertise: user.expertise || ""
    };

    sessionStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    return safeUser;
  }

  function register(data) {
    const users = readUsers();
    const email = data.email.trim().toLowerCase();

    if (!data.name.trim() || !email || !data.password) {
      throw new Error("Please complete all required fields.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Please enter a valid email address.");
    }

    if (data.password.length < 8) {
      throw new Error("Password must contain at least 8 characters.");
    }

    if (users.some(user => user.email === email) ||
        email === facilitator.email) {
      throw new Error("An account with this email already exists.");
    }

    if (!["young", "mentor"].includes(data.role)) {
      throw new Error("Please choose a valid account type.");
    }

    if (data.role === "mentor" && !data.expertise.trim()) {
      throw new Error("Please enter your area of expertise.");
    }

    const user = {
      id: "USR-" + Date.now(),
      name: data.name.trim(),
      email,
      password: data.password,
      role: data.role,
      expertise: data.expertise.trim(),
      status: "Active",
      joinedAt: new Date().toISOString().slice(0, 10)
    };

    users.push(user);
    saveUsers(users);

    return user;
  }

  function login(email, password) {
    const normalizedEmail = email.trim().toLowerCase();

    if (
      normalizedEmail === facilitator.email &&
      password === facilitator.password
    ) {
      return setSession(facilitator);
    }

    const user = readUsers().find(
      item => item.email === normalizedEmail &&
              item.password === password
    );

    if (!user) {
      throw new Error("Incorrect email or password.");
    }

    if (user.status !== "Active") {
      throw new Error("Your account is awaiting verification.");
    }

    return setSession(user);
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    showAuth();
  }

  function showAuth() {
    document.getElementById("mainApplication").style.display = "none";
    const screen = document.getElementById("authScreen");
    screen.style.display = "block";
    renderLogin();
  }

  function enterApplication(user) {
    document.getElementById("authScreen").style.display = "none";
    document.getElementById("mainApplication").style.display = "block";

    const profileName = document.getElementById("profileName");
    const profileRole = document.getElementById("profileRole");
    const avatar = document.getElementById("profileAvatar");

    profileName.textContent = user.name;
    profileRole.textContent =
      user.role === "young" ? "Young Person" :
      user.role === "mentor" ? "Alumni Mentor" : "Facilitator";

    avatar.textContent = user.name.charAt(0).toUpperCase();

    // Connect the authenticated account to the existing application.
    const roleSelect = document.getElementById("roleSelect");

    if (roleSelect) {
      roleSelect.value = user.role;
    }

    if (window.App) {
      App.navigate("overview");
    }

    if (window.lucide) lucide.createIcons();
  }

  function renderLogin() {
    const screen = document.getElementById("authScreen");

    screen.innerHTML = `
      <div class="auth-layout">
        <section class="auth-visual">
          <div class="auth-brand">
            <div class="brand-icon"><i data-lucide="graduation-cap"></i></div>
            <div><h2>THRIVE <span>CONNECT</span></h2><small>GROW TOGETHER</small></div>
          </div>

          <div class="auth-visual-content">
            <span class="auth-eyebrow">YOUR FUTURE. YOUR COMMUNITY.</span>
            <h1>Every journey<br>deserves a <span>guide.</span></h1>
            <p>Discover opportunities, connect with guidance and build a future with the support of a community that believes in you.</p>
            <div class="auth-feature"><i data-lucide="book-open"></i> Discover learning resources</div>
            <div class="auth-feature"><i data-lucide="users"></i> Connect through mentoring</div>
            <div class="auth-feature"><i data-lucide="shield-check"></i> Moderated and trusted support</div>
          </div>

          <div class="auth-visual-footer">A COMMUNITY BUILT ON TRUST AND GROWTH</div>
        </section>

        <section class="auth-panel">
          <div class="auth-form-wrap">
            <div class="auth-mobile-brand">THRIVE <span>CONNECT</span></div>
            <span class="section-kicker">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p class="auth-subtitle">Continue your journey with Thrive Connect.</p>

            <form id="loginForm">
              <div class="form-group">
                <label for="loginEmail">Email address</label>
                <input id="loginEmail" type="email" placeholder="you@example.com" required>
              </div>
              <div class="form-group">
                <label for="loginPassword">Password</label>
                <input id="loginPassword" type="password" placeholder="Enter your password" required>
              </div>
              <div id="authError" class="auth-error" role="alert"></div>
              <button class="btn btn-primary auth-submit" type="submit">Sign in <i data-lucide="arrow-right"></i></button>
            </form>

            <div class="auth-divider"><span>OR</span></div>
            <p class="auth-switch">New to Thrive Connect? <button id="showRegister">Create an account</button></p>

            <div class="demo-login">
              <strong>Facilitator demonstration account</strong>
              <p>Email: facilitator@thrive.demo</p>
              <p>Password: Thrive@123</p>
              <button type="button" id="demoLogin" class="text-link">Use demo account →</button>
            </div>
            <p class="auth-disclaimer">Prototype only · Use fictional information and demonstration passwords.</p>
          </div>
        </section>
      </div>
    `;

    document.getElementById("loginForm").addEventListener("submit", event => {
      event.preventDefault();

      try {
        const user = login(
          document.getElementById("loginEmail").value,
          document.getElementById("loginPassword").value
        );
        enterApplication(user);
      } catch (error) {
        document.getElementById("authError").textContent = error.message;
      }
    });

    document.getElementById("showRegister").addEventListener("click", renderRegister);

    document.getElementById("demoLogin").addEventListener("click", () => {
      try {
        enterApplication(login(facilitator.email, facilitator.password));
      } catch (error) {
        document.getElementById("authError").textContent = error.message;
      }
    });

    if (window.lucide) lucide.createIcons();
  }

  function renderRegister() {
    const screen = document.getElementById("authScreen");

    screen.innerHTML = `
      <div class="auth-layout">
        <section class="auth-visual">
          <div class="auth-brand">
            <div class="brand-icon"><i data-lucide="graduation-cap"></i></div>
            <div><h2>THRIVE <span>CONNECT</span></h2><small>GROW TOGETHER</small></div>
          </div>
          <div class="auth-visual-content">
            <span class="auth-eyebrow">BECOME PART OF THE COMMUNITY</span>
            <h1>Grow together.<br>Move <span>forward.</span></h1>
            <p>Whether you are looking for guidance or ready to share your experience, there is a place for you here.</p>
            <div class="auth-feature"><i data-lucide="users"></i> Join a supportive network</div>
            <div class="auth-feature"><i data-lucide="target"></i> Build meaningful connections</div>
            <div class="auth-feature"><i data-lucide="trending-up"></i> Keep learning and growing</div>
          </div>
          <div class="auth-visual-footer">YOUR NEXT CHAPTER STARTS HERE</div>
        </section>

        <section class="auth-panel">
          <div class="auth-form-wrap">
            <div class="auth-mobile-brand">THRIVE <span>CONNECT</span></div>
            <span class="section-kicker">JOIN THE NETWORK</span>
            <h2>Create your account</h2>
            <p class="auth-subtitle">Choose how you would like to participate.</p>

            <form id="registerForm">
              <div class="form-group">
                <label for="regRole">I want to join as</label>
                <select id="regRole" required>
                  <option value="young">Young Person</option>
                  <option value="mentor">Alumni Mentor</option>
                </select>
              </div>

              <div class="form-group">
                <label for="regName">Full name</label>
                <input id="regName" type="text" maxlength="60" placeholder="Enter your name" required>
              </div>

              <div class="form-group">
                <label for="regEmail">Email address</label>
                <input id="regEmail" type="email" placeholder="you@example.com" required>
              </div>

              <div class="form-group" id="expertiseGroup" hidden>
                <label for="regExpertise">Area of expertise</label>
                <select id="regExpertise">
                  <option value="">Choose your expertise</option>
                  <option>Career Guidance</option>
                  <option>CV Review</option>
                  <option>Software Development</option>
                  <option>Communication Skills</option>
                  <option>Interview Preparation</option>
                  <option>Higher Education</option>
                  <option>Entrepreneurship</option>
                  <option>Other</option>
                </select>
              </div>

              <div class="form-group">
                <label for="regPassword">Create password</label>
                <input id="regPassword" type="password" minlength="8" placeholder="Minimum 8 characters" required>
              </div>

              <div class="form-group">
                <label for="regConfirm">Confirm password</label>
                <input id="regConfirm" type="password" minlength="8" placeholder="Re-enter password" required>
              </div>

              <div id="registerError" class="auth-error" role="alert"></div>
              <button type="submit" class="btn btn-primary auth-submit">Create account <i data-lucide="arrow-right"></i></button>
            </form>

            <p class="auth-switch">Already have an account? <button id="showLogin">Sign in</button></p>
            <p class="auth-disclaimer">All registrations are simulated and stored in this browser for demonstration purposes.</p>
          </div>
        </section>
      </div>
    `;

    const roleInput = document.getElementById("regRole");
    const expertiseGroup = document.getElementById("expertiseGroup");
    const expertiseInput = document.getElementById("regExpertise");

    function updateRoleFields() {
      const isMentor = roleInput.value === "mentor";
      expertiseGroup.hidden = !isMentor;
      expertiseInput.required = isMentor;
    }

    roleInput.addEventListener("change", updateRoleFields);
    updateRoleFields();

    document.getElementById("showLogin").addEventListener("click", renderLogin);

    document.getElementById("registerForm").addEventListener("submit", event => {
      event.preventDefault();

      const password = document.getElementById("regPassword").value;
      const confirm = document.getElementById("regConfirm").value;

      if (password !== confirm) {
        document.getElementById("registerError").textContent = "Passwords do not match.";
        return;
      }

      try {
        const user = register({
          name: document.getElementById("regName").value,
          email: document.getElementById("regEmail").value,
          password,
          role: roleInput.value,
          expertise: expertiseInput.value
        });

        enterApplication(user);
      } catch (error) {
        document.getElementById("registerError").textContent = error.message;
      }
    });

    if (window.lucide) lucide.createIcons();
  }

  function init() {
    document.getElementById("logoutButton").addEventListener("click", logout);

    const session = getSession();

    if (session) {
      enterApplication(session);
    } else {
      showAuth();
    }
  }

  return {
    init,
    getSession,
    getUsers: readUsers,
    logout,
    enterApplication
  };
})();

document.addEventListener("DOMContentLoaded", AuthModule.init);
