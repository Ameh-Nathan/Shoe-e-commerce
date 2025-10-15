
        // slide hero title
        const titles = [
            "Step Into Your Style",
            "Premium Collection",
            "Everyday Comfort"
        ]
        const descriptions = [
            "Discover the perfect pair from our curated collection of premium sneakers, casual shoes, and athletic footwear designed for every lifestyle.",
            "Experience luxury and comfort with our handcrafted shoes made from the finest materials for the discerning customer.",
            "From morning commute to evening adventures, find shoes that keep you comfortable and stylish all day long."
        ]

        let index = 0

        function changeText() {
            document.getElementById("box-content-h1").textContent = titles[index]

            document.getElementById("box-content-para").textContent = descriptions[index]

            // Move to next index
            index = (index + 1) % titles.length
        }

            // change text every 4 seconds 
            setInterval(changeText, 4000)



            // sidebar functions

            function showSidebar(){
                const sidebar = document.querySelector(".sidebar")
                sidebar.style.display = 'flex'
            }

            function hideSidebar(){
                const sidebar = document.querySelector(".sidebar")
                sidebar.style.display = 'none'
            }






            // =============================
            // Check if user is logged in
            // =============================
            document.addEventListener("DOMContentLoaded", () => {
                const loggedInUser = JSON.parse(localStorage.getItem("currentUser"));

                const loginBox = document.querySelector(".login_box");
                const userBox = document.querySelector(".user_box");
                const userLabel = document.getElementById("user_label");

                if (loggedInUser) {
                console.log("✅ Logged in as:", loggedInUser.name);
                userLabel.textContent = `Hi, ${loggedInUser.name}`;
                loginBox.style.display = "none";
                userBox.style.display = "flex";
                } else {
                loginBox.style.display = "flex";
                userBox.style.display = "none";
                }

                // =============================
                // Log Out functionality
                // =============================
                const logoutBtn = document.getElementById("Log_Out");
                logoutBtn.addEventListener("click", () => {
                localStorage.removeItem("currentUser");
                alert("You’ve been logged out!");
                window.location.reload(); // refresh to update UI
                });
            });






                        // ===== Universal Collection Navigation Logic =====
            document.addEventListener("DOMContentLoaded", () => {
            // Step 1: Check if we're on products.html
            const isProductsPage = window.location.pathname.includes("products.html");

            if (isProductsPage) {
                const params = new URLSearchParams(window.location.search);
                const collection = params.get("collection"); 

                if (collection) {
                // Filter products by collection
                const filtered = Products.filter(p => p.collection === collection);
                renderProducts(filtered);

                // Update the header text dynamically
                const headerTitle = document.querySelector("main .container h1");
                const headerDesc = document.querySelector("main .container p");

                if (headerTitle && headerDesc) {
                    headerTitle.textContent = `${collection}'s Collection`;
                    headerDesc.textContent = `Explore our ${collection.toLowerCase()} footwear collection`;
                }
                } else {
                // If no ?collection in URL, show all products
                renderProducts(Products);
                }
            }
            });



                            function updateCartCounter() {
            // Get cart from localStorage
            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            // Sum all quantities in the cart
            let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

            // Update the cart counter element  
            document.getElementById("cart-count").textContent = totalItems;

            }

                    // ===============================
        // Cart icon redirect
        // ===============================
        document.querySelector(".fa-bag-shopping").addEventListener("click", () => {
            window.location.href = "./cart-page.html";
        });

            
            updateCartCounter();

